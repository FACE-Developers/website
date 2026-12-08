export function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function VisionIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
      <path d="M3 16s4.7-8 13-8 13 8 13 8-4.7 8-13 8S3 16 3 16Z" />
      <circle cx="16" cy="16" r="3.5" />
    </svg>
  );
}

export function MissionIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="12" />
      <circle cx="16" cy="16" r="7" />
      <circle cx="16" cy="16" r="2" />
    </svg>
  );
}

export function SchoolIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
      <path d="m3 13 13-8 13 8M6 14v12h20V14M12 26v-8h8v8" />
      <path d="M10 15h.01M22 15h.01" />
    </svg>
  );
}

export function MealIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
      <path d="M5 17h22l-2 10H7L5 17Zm4 0c0-4 3-7 7-7s7 3 7 7M16 4v3m-7-1 2 3m12-3-2 3" />
    </svg>
  );
}

export function FamilyIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
      <circle cx="12" cy="10" r="4" />
      <circle cx="23" cy="12" r="3" />
      <path d="M4 27v-3a8 8 0 0 1 16 0v3H4Zm17-8a6 6 0 0 1 7 6v2h-5" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="m4 10 4 4 8-8" />
    </svg>
  );
}
