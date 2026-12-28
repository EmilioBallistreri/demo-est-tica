import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, cliente } from '../config/applyClientConfig';

export interface TurneroWidgetProps {
  variant?: 'compact' | 'full';
  initialService?: string;
  initialZone?: string;
  inModal?: boolean;
  onComplete?: () => void;
}

interface DayOption {
  iso: string;
  date: Date;
  dayShort: string;
  dayNum: number;
  monthShort: string;
  fullLabel: string;
  isSaturday: boolean;
}

interface ConfirmedBooking {
  code: string;
  service: string;
  duration: string;
  professional: string;
  dateIso: string;
  dateLabel: string;
  time: string;
  name: string;
  whatsapp: string;
  zone?: string;
  address?: string;
  notes?: string;
}

const STORAGE_KEY = 'elea_turnero_bookings_v1';
const DAYS_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const DAYS_FULL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MONTHS_SHORT = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function generateUpcomingDays(count = 14): DayOption[] {
  const result: DayOption[] = [];
  const validDays = new Set(cliente.agenda.diasHabiles);
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);
  // Start from tomorrow so slots are always available and clean
  cursor.setDate(cursor.getDate() + 1);

  let guard = 0;
  while (result.length < count && guard < 45) {
    const dow = cursor.getDay();
    if (validDays.has(dow)) {
      const copy = new Date(cursor.getTime());
      const dayNum = copy.getDate();
      const monthShort = MONTHS_SHORT[copy.getMonth()];
      const dayFull = DAYS_FULL[dow];
      result.push({
        iso: toIsoDate(copy),
        date: copy,
        dayShort: DAYS_SHORT[dow],
        dayNum,
        monthShort,
        fullLabel: `${dayFull.charAt(0).toUpperCase()}${dayFull.slice(1)} ${dayNum} de ${monthShort}`,
        isSaturday: dow === 6,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
    guard += 1;
  }

  return result;
}

function getStoredBookedKeys(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBookedKey(key: string): void {
  try {
    const existing = getStoredBookedKeys();
    if (!existing.includes(key)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, key]));
    }
  } catch {
    // Ignore storage errors in private browsing
  }
}

function isSimulatedOccupied(dateIso: string, slot: string): boolean {
  // Deterministic realistic occupancy (~1-2 slots per day)
  const hash = (dateIso + slot).split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return hash % 7 === 0;
}

function parseDurationMinutes(durationText: string): number {
  const normalized = durationText.toLowerCase().trim();
  const match = normalized.match(/(\d+(?:[.,]\d+)?)/);
  if (!match) return 45;
  const value = parseFloat(match[1].replace(',', '.'));
  if (!Number.isFinite(value) || value <= 0) return 45;
  if (normalized.includes('hora') || /\bhs?\b/.test(normalized)) {
    return Math.round(value * 60);
  }
  return Math.round(value);
}

function buildGoogleCalendarUrl(booking: ConfirmedBooking): string {
  const [year, month, day] = booking.dateIso.split('-').map(Number);
  const [hour, minute] = booking.time.split(':').map(Number);
  const start = new Date(year, month - 1, day, hour, minute);
  const durationMinutes = parseDurationMinutes(booking.duration);
  const end = new Date(start.getTime() + durationMinutes * 60000);

  const fmt = (dt: Date) =>
    `${dt.getFullYear()}${String(dt.getMonth() + 1).padStart(2, '0')}${String(dt.getDate()).padStart(2, '0')}T${String(dt.getHours()).padStart(2, '0')}${String(dt.getMinutes()).padStart(2, '0')}00`;

  const isVisita = cliente.agenda.modo === 'visita';
  const title = isVisita
    ? `Visita ${cliente.marca.nombre} — ${booking.service}`
    : `Turno ${cliente.marca.nombre} — ${booking.service}`;
  const location = isVisita
    ? `${booking.address || ''} (${booking.zone || cliente.marca.zona})`
    : cliente.ubicacion.direccion;
  const details = [
    `Código de reserva: ${booking.code}`,
    `Servicio: ${booking.service}`,
    booking.professional ? `Profesional: ${booking.professional}` : '',
    `Contacto ${cliente.marca.nombre}: ${cliente.contacto.whatsappDisplay}`,
  ]
    .filter(Boolean)
    .join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${fmt(start)}/${fmt(end)}`,
    location,
    details,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export const TurneroWidget: React.FC<TurneroWidgetProps> = ({
  variant = 'compact',
  initialService = '',
  initialZone = '',
  inModal = false,
  onComplete,
}) => {
  const isVisita = cliente.agenda.modo === 'visita';
  const days = useMemo(() => generateUpcomingDays(variant === 'full' ? 14 : 15), [variant]);
  const defaultService =
    initialService || cliente.servicios.items[0]?.nombre || 'Evaluación diagnóstica general';
  const defaultZone = initialZone || cliente.zonas.items[0]?.nombre || cliente.marca.zona;

  const [step, setStep] = useState<1 | 2>(1);
  const [dayPage, setDayPage] = useState(0);
  const [service, setService] = useState(defaultService);
  const [professional, setProfessional] = useState('Primera disponibilidad');
  const [selectedDayIso, setSelectedDayIso] = useState(days[0]?.iso || '');
  const [selectedTime, setSelectedTime] = useState('');
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [zone, setZone] = useState(defaultZone);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [bookedKeys, setBookedKeys] = useState<string[]>(() => getStoredBookedKeys());
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
      setConfirmed(null);
    }
  }, [initialService]);

  useEffect(() => {
    if (initialZone) {
      setZone(initialZone);
    }
  }, [initialZone]);

  const selectedDay = useMemo(
    () => days.find((d) => d.iso === selectedDayIso) || days[0],
    [days, selectedDayIso]
  );

  const selectedServiceObj = useMemo(
    () => cliente.servicios.items.find((item) => item.nombre === service),
    [service]
  );

  const slotsForDay = useMemo(() => {
    if (!selectedDay) return [];
    const baseSlots = selectedDay.isSaturday
      ? cliente.agenda.horariosSabado
      : cliente.agenda.horariosSemana;
    return baseSlots.map((time) => {
      const key = `${selectedDay.iso}_${time}`;
      const occupied = bookedKeys.includes(key) || isSimulatedOccupied(selectedDay.iso, time);
      return { time, occupied };
    });
  }, [selectedDay, bookedKeys]);

  const hasAvailableSlots = useMemo(
    () => slotsForDay.some((slot) => !slot.occupied),
    [slotsForDay]
  );

  // Auto-select first available slot when day changes
  useEffect(() => {
    const stillValid = slotsForDay.some((s) => s.time === selectedTime && !s.occupied);
    if (!stillValid) {
      const firstFree = slotsForDay.find((s) => !s.occupied);
      setSelectedTime(firstFree ? firstFree.time : '');
    }
  }, [slotsForDay, selectedTime]);

  const daysPerPage = variant === 'full' ? 7 : 5;
  const maxPage = Math.max(0, Math.ceil(days.length / daysPerPage) - 1);
  const visibleDays = days.slice(dayPage * daysPerPage, (dayPage + 1) * daysPerPage);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDay || !selectedTime || !name.trim() || !whatsapp.trim()) return;

    const codePrefix = cliente.marca.nombre.replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase() || 'TR';
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const code = `${codePrefix}-${randomNum}`;
    const slotKey = `${selectedDay.iso}_${selectedTime}`;

    saveBookedKey(slotKey);
    setBookedKeys((prev) => [...prev, slotKey]);

    const booking: ConfirmedBooking = {
      code,
      service,
      duration: selectedServiceObj?.duracion || '45 min',
      professional: isVisita ? 'Equipo técnico asignado' : professional,
      dateIso: selectedDay.iso,
      dateLabel: selectedDay.fullLabel,
      time: selectedTime,
      name: name.trim(),
      whatsapp: whatsapp.trim(),
      zone: isVisita ? zone : undefined,
      address: isVisita ? address.trim() : undefined,
      notes: notes.trim() || undefined,
    };

    setConfirmed(booking);
    onComplete?.();
  };

  const resetBooking = () => {
    setConfirmed(null);
    setStep(1);
    setName('');
    setWhatsapp('');
    setAddress('');
    setNotes('');
  };

  const buildBookingWhatsAppUrl = (booking: ConfirmedBooking) => {
    const lines = [
      isVisita
        ? `Hola ${cliente.marca.nombre}, acabo de agendar una *visita a domicilio* desde la web:`
        : `Hola ${cliente.marca.nombre}, acabo de reservar un *turno online* desde la web:`,
      `• Código: *${booking.code}*`,
      `• Servicio: ${booking.service}`,
      !isVisita ? `• Profesional: ${booking.professional}` : '',
      `• Fecha: ${booking.dateLabel}`,
      `• Horario: ${booking.time} hs`,
      isVisita && booking.zone ? `• Zona: ${booking.zone}` : '',
      isVisita && booking.address ? `• Dirección: ${booking.address}` : '',
      `• Nombre: ${booking.name}`,
      `• WhatsApp: ${booking.whatsapp}`,
      booking.notes ? `• Nota: ${booking.notes}` : '',
    ].filter(Boolean);

    return buildWhatsAppUrl(lines.join('\n'));
  };

  // ---------------- CONFIRMED TICKET STATE ----------------
  if (confirmed) {
    const waUrl = buildBookingWhatsAppUrl(confirmed);
    const gcalUrl = buildGoogleCalendarUrl(confirmed);

    return (
      <div className="rounded-3xl border border-[#1F5E3B]/30 bg-[var(--color-card)] p-6 shadow-[0_20px_45px_-28px_rgba(30,27,24,0.22)] sm:p-7">
        <div className={`flex items-start gap-3 ${inModal ? 'pr-10' : ''}`}>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1F5E3B]/12 text-[#1F5E3B]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1F5E3B] uppercase">
              {isVisita ? 'Visita pre-agendada' : 'Turno reservado'} · #{confirmed.code}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
              ¡Listo, {confirmed.name.split(' ')[0]}!
            </h3>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              Reservamos tu espacio. Confirmá el aviso por WhatsApp para recibir el recordatorio.
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-2.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 text-sm">
          <div className="flex justify-between gap-3">
            <span className="text-[var(--color-text-muted)]">Servicio</span>
            <span className="text-right font-semibold text-[var(--color-text)]">
              {confirmed.service}
            </span>
          </div>
          {!isVisita && (
            <div className="flex justify-between gap-3">
              <span className="text-[var(--color-text-muted)]">Profesional</span>
              <span className="text-right font-medium text-[var(--color-text)]">
                {confirmed.professional}
              </span>
            </div>
          )}
          <div className="flex justify-between gap-3">
            <span className="text-[var(--color-text-muted)]">Fecha y hora</span>
            <span className="text-right font-semibold text-[var(--color-text)]">
              {confirmed.dateLabel} · {confirmed.time} hs
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-[var(--color-text-muted)]">
              {isVisita ? 'Domicilio' : 'Sede'}
            </span>
            <span className="text-right font-medium text-[var(--color-text)]">
              {isVisita
                ? `${confirmed.address || 'A confirmar'} (${confirmed.zone})`
                : cliente.ubicacion.direccion}
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-whatsapp-hover)]"
          >
            <MessageCircle className="h-4 w-4" />
            Confirmar reserva por WhatsApp
          </a>
          <a
            href={gcalUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-xs font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)]"
          >
            <CalendarPlus className="h-4 w-4 text-[var(--color-accent-hover)]" />
            Agregar a Google Calendar
          </a>
          <button
            type="button"
            onClick={resetBooking}
            className="mt-1 cursor-pointer text-center text-xs font-semibold text-[var(--color-text-muted)] underline hover:text-[var(--color-text)]"
          >
            {isVisita ? 'Agendar otra visita' : 'Sacar otro turno'}
          </button>
        </div>
      </div>
    );
  }

  // ---------------- FULL VARIANT (/turnos) ----------------
  if (variant === 'full') {
    return (
      <form
        onSubmit={handleConfirm}
        className="grid gap-6 lg:grid-cols-12"
      >
        {/* Left: Service, Professional/Zone, Date & Time */}
        <div className="space-y-6 rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm sm:p-8 lg:col-span-7">
          {/* 1. Service */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="turnero-full-service"
                className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-hover)] uppercase"
              >
                1. {isVisita ? 'Servicio a domicilio' : 'Elegí el tratamiento'}
              </label>
              {selectedServiceObj && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface)] px-2.5 py-0.5 text-[0.7rem] font-medium text-[var(--color-text-muted)]">
                  <Clock className="h-3 w-3 text-[var(--color-accent-hover)]" />
                  {selectedServiceObj.duracion}
                </span>
              )}
            </div>
            <select
              id="turnero-full-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-2.5 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm font-medium text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-accent)] focus:bg-white"
            >
              <option value="Evaluación diagnóstica general">
                Evaluación diagnóstica general (30 min)
              </option>
              {cliente.servicios.items.map((item) => (
                <option key={item.id} value={item.nombre}>
                  {item.nombre} ({item.duracion})
                </option>
              ))}
            </select>
          </div>

          {/* 2. Professional (turnero) OR Zone (visita) */}
          {!isVisita && cliente.agenda.profesionales.length > 0 && (
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-hover)] uppercase">
                2. Profesional preferido
              </p>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setProfessional('Primera disponibilidad')}
                  className={`cursor-pointer rounded-2xl border p-3 text-left transition-all ${
                    professional === 'Primera disponibilidad'
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                      : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-accent)]'
                  }`}
                >
                  <UserCheck
                    className={`h-4 w-4 ${
                      professional === 'Primera disponibilidad'
                        ? 'text-[#D4BA9A]'
                        : 'text-[var(--color-accent-hover)]'
                    }`}
                  />
                  <p className="mt-2 text-xs font-semibold">Sin preferencia</p>
                  <p
                    className={`mt-0.5 text-[0.7rem] ${
                      professional === 'Primera disponibilidad'
                        ? 'text-white/75'
                        : 'text-[var(--color-text-muted)]'
                    }`}
                  >
                    Primera disponibilidad
                  </p>
                </button>

                {cliente.agenda.profesionales.map((prof) => {
                  const active = professional === prof.nombre;
                  return (
                    <button
                      key={prof.id}
                      type="button"
                      onClick={() => setProfessional(prof.nombre)}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-2xl border p-3 text-left transition-all ${
                        active
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                          : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-accent)]'
                      }`}
                    >
                      {prof.imagen && (
                        <img
                          src={prof.imagen}
                          alt={prof.nombre}
                          className="h-10 w-10 shrink-0 rounded-full object-cover"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">{prof.nombre}</p>
                        <p
                          className={`truncate text-[0.68rem] ${
                            active ? 'text-white/75' : 'text-[var(--color-text-muted)]'
                          }`}
                        >
                          {prof.rol}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. Date Picker */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-hover)] uppercase">
                {isVisita ? '2. Elegí el día de visita' : '3. Elegí el día'}
              </p>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Días anteriores"
                  disabled={dayPage === 0}
                  onClick={() => setDayPage((p) => Math.max(0, p - 1))}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Siguientes días"
                  disabled={dayPage >= maxPage}
                  onClick={() => setDayPage((p) => Math.min(maxPage, p + 1))}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-7">
              {visibleDays.map((day) => {
                const active = day.iso === selectedDayIso;
                return (
                  <button
                    key={day.iso}
                    type="button"
                    onClick={() => setSelectedDayIso(day.iso)}
                    className={`flex cursor-pointer flex-col items-center rounded-2xl border px-2 py-2.5 transition-all ${
                      active
                        ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-sm'
                        : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-accent)]'
                    }`}
                  >
                    <span
                      className={`text-[0.65rem] font-semibold uppercase ${
                        active ? 'text-[#D4BA9A]' : 'text-[var(--color-text-muted)]'
                      }`}
                    >
                      {day.dayShort}
                    </span>
                    <span className="mt-0.5 text-lg font-bold leading-none">{day.dayNum}</span>
                    <span
                      className={`mt-0.5 text-[0.65rem] ${
                        active ? 'text-white/75' : 'text-[var(--color-text-muted)]'
                      }`}
                    >
                      {day.monthShort}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Time Slots */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-hover)] uppercase">
                {isVisita ? '3. Horario de llegada' : '4. Horarios disponibles'}
              </p>
              <span className="text-xs text-[var(--color-text-muted)]">
                {selectedDay?.fullLabel}
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {slotsForDay.map(({ time, occupied }) => {
                const active = selectedTime === time && !occupied;
                return (
                  <button
                    key={time}
                    type="button"
                    disabled={occupied}
                    onClick={() => setSelectedTime(time)}
                    className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all ${
                      occupied
                        ? 'cursor-not-allowed border-dashed border-[var(--color-border)] bg-[var(--color-surface)]/70 text-[var(--color-text-muted)]/45 line-through'
                        : active
                          ? 'cursor-pointer border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-sm'
                          : 'cursor-pointer border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-accent)]'
                    }`}
                  >
                    {time} hs
                  </button>
                );
              })}
            </div>
            {!hasAvailableSlots && (
              <p className="mt-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-xs text-[var(--color-text-muted)]">
                No quedan horarios libres para este día. Elegí otra fecha disponible arriba.
              </p>
            )}
          </div>
        </div>

        {/* Right: Contact details + Summary + Confirm */}
        <div className="flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm sm:p-8 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-hover)] uppercase">
              Tus datos para confirmar
            </p>

            {/* Live Selection Summary */}
            <div className="mt-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-xs">
              <p className="font-semibold text-[var(--color-text)]">{service}</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--color-text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[var(--color-accent-hover)]" />
                  {selectedDay?.fullLabel}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-text)]">
                  <Clock className="h-3.5 w-3.5 text-[var(--color-accent-hover)]" />
                  {selectedTime ? `${selectedTime} hs` : 'Elegí un horario'}
                </span>
              </p>
              {!isVisita && (
                <p className="mt-1 text-[var(--color-text-muted)]">
                  Profesional: <span className="font-medium text-[var(--color-text)]">{professional}</span>
                </p>
              )}
            </div>

            <div className="mt-5 space-y-3.5">
              <div>
                <label
                  htmlFor="turnero-full-name"
                  className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
                >
                  Nombre y apellido *
                </label>
                <input
                  id="turnero-full-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Sofía Martínez"
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-3 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-accent)] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="turnero-full-wa"
                  className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
                >
                  Tu WhatsApp *
                </label>
                <input
                  id="turnero-full-wa"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="Ej. 11 5555-1234"
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-3 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-accent)] focus:bg-white"
                />
              </div>

              {isVisita && (
                <>
                  <div>
                    <label
                      htmlFor="turnero-full-zone"
                      className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
                    >
                      Barrio / Zona *
                    </label>
                    <select
                      id="turnero-full-zone"
                      value={zone}
                      onChange={(e) => setZone(e.target.value)}
                      className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-3 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)] focus:bg-white"
                    >
                      {cliente.zonas.items.map((z) => (
                        <option key={z.slug} value={z.nombre}>
                          {z.nombre}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="turnero-full-address"
                      className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
                    >
                      Dirección de la visita *
                    </label>
                    <input
                      id="turnero-full-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Calle, altura, piso / depto"
                      className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-3 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)] focus:bg-white"
                    />
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="turnero-full-notes"
                  className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
                >
                  {isVisita ? 'Contanos qué necesitás revisar (opcional)' : 'Consulta o nota (opcional)'}
                </label>
                <textarea
                  id="turnero-full-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    isVisita
                      ? 'Ej. Pérdida en cocina / equipo no enfría...'
                      : 'Ej. Primera vez / quiero evaluar bioestimuladores...'
                  }
                  className="w-full resize-none rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)] focus:bg-white"
                />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <button
              type="submit"
              disabled={!selectedTime}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Calendar className="h-4 w-4" />
              {isVisita ? 'Confirmar agenda de visita' : 'Confirmar turno online'}
            </button>

            <p className="mt-3 flex items-start gap-1.5 text-[0.72rem] text-[var(--color-text-muted)]">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent-hover)]" />
              {cliente.agenda.politicaCancelacion}
            </p>
          </div>
        </div>
      </form>
    );
  }

  // ---------------- COMPACT VARIANT (Hero & Modal) ----------------
  return (
    <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 shadow-[0_20px_45px_-28px_rgba(30,27,24,0.22)] sm:p-6">
      <div className={`flex items-center justify-between gap-2 ${inModal ? 'pr-11' : ''}`}>
        <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-hover)] uppercase">
          <Calendar className="h-3.5 w-3.5" />
          {isVisita ? 'Agenda de visita' : 'Turnero online'}
        </div>
        <span className="rounded-full bg-[var(--color-surface)] px-2.5 py-0.5 text-[0.68rem] font-semibold text-[var(--color-text-muted)]">
          Paso {step} de 2
        </span>
      </div>

      <h2 className="mt-2 font-serif text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
        {cliente.agenda.tituloHero}
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)] sm:text-sm">
        {cliente.agenda.subtituloHero}
      </p>

      {step === 1 ? (
        <div className="mt-4 space-y-4">
          {/* Service selector */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="turnero-compact-service"
                className="text-xs font-semibold text-[var(--color-text)]"
              >
                {isVisita ? '¿Qué servicio necesitás?' : 'Tratamiento'}
              </label>
              {selectedServiceObj && (
                <span className="text-[0.7rem] font-medium text-[var(--color-text-muted)]">
                  {selectedServiceObj.duracion}
                </span>
              )}
            </div>
            <select
              id="turnero-compact-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)] focus:bg-white"
            >
              <option value="Evaluación diagnóstica general">Evaluación diagnóstica general</option>
              {cliente.servicios.items.map((item) => (
                <option key={item.id} value={item.nombre}>
                  {item.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Day picker */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--color-text)]">Elegí el día</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Ver días anteriores"
                  disabled={dayPage === 0}
                  onClick={() => setDayPage((p) => Math.max(0, p - 1))}
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] disabled:opacity-35"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Ver siguientes días"
                  disabled={dayPage >= maxPage}
                  onClick={() => setDayPage((p) => Math.min(maxPage, p + 1))}
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] disabled:opacity-35"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {visibleDays.map((day) => {
                const active = day.iso === selectedDayIso;
                return (
                  <button
                    key={day.iso}
                    type="button"
                    onClick={() => setSelectedDayIso(day.iso)}
                    className={`flex cursor-pointer flex-col items-center rounded-xl border px-1.5 py-2 transition-colors ${
                      active
                        ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                        : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-accent)]'
                    }`}
                  >
                    <span
                      className={`text-[0.62rem] font-semibold uppercase ${
                        active ? 'text-[#D4BA9A]' : 'text-[var(--color-text-muted)]'
                      }`}
                    >
                      {day.dayShort}
                    </span>
                    <span className="mt-0.5 text-sm font-bold leading-none">{day.dayNum}</span>
                    <span
                      className={`mt-0.5 text-[0.6rem] ${
                        active ? 'text-white/75' : 'text-[var(--color-text-muted)]'
                      }`}
                    >
                      {day.monthShort}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time slots */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--color-text)]">
                Horarios disponibles
              </span>
              <span className="text-[0.7rem] text-[var(--color-text-muted)]">
                {selectedDay?.fullLabel}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
              {slotsForDay.map(({ time, occupied }) => {
                const active = selectedTime === time && !occupied;
                return (
                  <button
                    key={time}
                    type="button"
                    disabled={occupied}
                    onClick={() => setSelectedTime(time)}
                    className={`rounded-xl border px-2 py-2 text-xs font-semibold transition-colors ${
                      occupied
                        ? 'cursor-not-allowed border-dashed border-[var(--color-border)] bg-[var(--color-surface)]/70 text-[var(--color-text-muted)]/45 line-through'
                        : active
                          ? 'cursor-pointer border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                          : 'cursor-pointer border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-accent)]'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>

          {!hasAvailableSlots && (
            <p className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-xs text-[var(--color-text-muted)]">
              No quedan horarios libres para este día. Probá otra fecha arriba.
            </p>
          )}

          <button
            type="button"
            disabled={!selectedTime}
            onClick={() => setStep(2)}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {selectedTime
              ? `Continuar (${selectedDay?.dayShort} ${selectedDay?.dayNum} · ${selectedTime} hs)`
              : 'Sin horarios libres este día'}
            {selectedTime && <ArrowRight className="h-4 w-4" />}
          </button>

          <p className="text-center text-[0.72rem] text-[var(--color-text-muted)]">
            <MapPin className="mr-1 inline h-3 w-3 text-[var(--color-accent-hover)]" />
            {isVisita ? `Cobertura en ${cliente.marca.zona} y alrededores` : `Sede ${cliente.marca.zona} · Sin seña previa`}
          </p>
        </div>
      ) : (
        <form onSubmit={handleConfirm} className="mt-4 space-y-3.5">
          {/* Selected slot summary */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5 text-xs">
            <div className="min-w-0">
              <p className="truncate font-semibold text-[var(--color-text)]">{service}</p>
              <p className="mt-0.5 text-[var(--color-text-muted)]">
                {selectedDay?.fullLabel} · <strong className="text-[var(--color-text)]">{selectedTime} hs</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-2.5 py-1 text-[0.7rem] font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)]"
            >
              <ArrowLeft className="h-3 w-3" />
              Cambiar
            </button>
          </div>

          {!isVisita && cliente.agenda.profesionales.length > 0 && (
            <div>
              <label
                htmlFor="turnero-compact-prof"
                className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
              >
                Profesional
              </label>
              <select
                id="turnero-compact-prof"
                value={professional}
                onChange={(e) => setProfessional(e.target.value)}
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)] focus:bg-white"
              >
                <option value="Primera disponibilidad">Sin preferencia (primera disponible)</option>
                {cliente.agenda.profesionales.map((p) => (
                  <option key={p.id} value={p.nombre}>
                    {p.nombre} — {p.rol}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="turnero-compact-name"
              className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
            >
              Nombre y apellido *
            </label>
            <input
              id="turnero-compact-name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Sofía Martínez"
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="turnero-compact-wa"
              className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
            >
              Tu WhatsApp *
            </label>
            <input
              id="turnero-compact-wa"
              type="tel"
              required
              autoComplete="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="Ej. 11 5555-1234"
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)] focus:bg-white"
            />
          </div>

          {isVisita && (
            <>
              <div>
                <label
                  htmlFor="turnero-compact-zone"
                  className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
                >
                  Zona / Barrio *
                </label>
                <select
                  id="turnero-compact-zone"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)] focus:bg-white"
                >
                  {cliente.zonas.items.map((z) => (
                    <option key={z.slug} value={z.nombre}>
                      {z.nombre}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="turnero-compact-address"
                  className="mb-1 block text-xs font-semibold text-[var(--color-text)]"
                >
                  Dirección de la visita *
                </label>
                <input
                  id="turnero-compact-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Calle, altura, piso / depto"
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)] focus:bg-white"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            <Calendar className="h-4 w-4" />
            {isVisita ? 'Confirmar visita' : 'Confirmar turno'}
          </button>
        </form>
      )}
    </div>
  );
};
