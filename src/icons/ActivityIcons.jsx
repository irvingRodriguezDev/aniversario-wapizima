// Music Note SVG
export function IconMusic({ size = 48, color = "#FFD700" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 48 48'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <circle cx='14' cy='36' r='6' fill={color} opacity='0.95' />
      <circle cx='34' cy='30' r='6' fill={color} opacity='0.95' />
      <rect x='19' y='6' width='4' height='30' rx='2' fill={color} />
      <rect x='39' y='4' width='4' height='26' rx='2' fill={color} />
      <rect x='19' y='6' width='24' height='5' rx='2' fill={color} />
    </svg>
  );
}

// Trophy SVG
export function IconTrophy({ size = 48, color = "#FFD700" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 48 48'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path d='M14 6h20v16a10 10 0 01-20 0V6z' fill={color} opacity='0.95' />
      <path
        d='M8 8h6v10a6 6 0 01-6 0V8zM34 8h6v10a6 6 0 01-6 0V8z'
        fill={color}
        opacity='0.6'
      />
      <rect
        x='20'
        y='32'
        width='8'
        height='6'
        rx='1'
        fill={color}
        opacity='0.9'
      />
      <rect x='14' y='38' width='20' height='4' rx='2' fill={color} />
      <circle cx='24' cy='18' r='4' fill='white' opacity='0.35' />
    </svg>
  );
}

// Gift / Raffle Box SVG
export function IconGift({ size = 48, color = "#FFD700" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 48 48'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <rect
        x='6'
        y='20'
        width='36'
        height='24'
        rx='3'
        fill={color}
        opacity='0.9'
      />
      <rect x='6' y='13' width='36' height='9' rx='3' fill={color} />
      <rect
        x='22'
        y='13'
        width='4'
        height='31'
        rx='2'
        fill='white'
        opacity='0.35'
      />
      <rect x='6' y='20' width='36' height='4' fill='white' opacity='0.2' />
      {/* Ribbon bow */}
      <path
        d='M24 13 C18 6, 10 6, 12 12 C14 18, 22 15, 24 13Z'
        fill={color}
        opacity='0.7'
      />
      <path
        d='M24 13 C30 6, 38 6, 36 12 C34 18, 26 15, 24 13Z'
        fill={color}
        opacity='0.7'
      />
      <circle cx='24' cy='13' r='3' fill='white' opacity='0.5' />
    </svg>
  );
}

// Book / Classes SVG
export function IconClasses({ size = 48, color = "#FFD700" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 48 48'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <rect
        x='8'
        y='6'
        width='26'
        height='36'
        rx='3'
        fill={color}
        opacity='0.9'
      />
      <rect
        x='8'
        y='6'
        width='6'
        height='36'
        rx='3'
        fill={color}
        opacity='0.5'
      />
      <rect
        x='34'
        y='6'
        width='6'
        height='36'
        rx='2'
        fill={color}
        opacity='0.4'
      />
      <rect
        x='16'
        y='14'
        width='14'
        height='2.5'
        rx='1'
        fill='white'
        opacity='0.5'
      />
      <rect
        x='16'
        y='20'
        width='14'
        height='2.5'
        rx='1'
        fill='white'
        opacity='0.5'
      />
      <rect
        x='16'
        y='26'
        width='10'
        height='2.5'
        rx='1'
        fill='white'
        opacity='0.5'
      />
    </svg>
  );
}

// Star / Dynamics SVG
export function IconDynamics({ size = 48, color = "#FFD700" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 48 48'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M24 4l4.9 14.6H44l-12.4 9 4.7 14.6L24 33l-12.3 9.2 4.7-14.6L4 18.6h15.1L24 4z'
        fill={color}
        opacity='0.95'
      />
      <path
        d='M24 4l4.9 14.6H44l-12.4 9 4.7 14.6L24 33l-12.3 9.2 4.7-14.6L4 18.6h15.1L24 4z'
        fill='white'
        opacity='0.12'
      />
    </svg>
  );
}

// Nail / Beauty SVG (bonus)
export function IconNail({ size = 48, color = "#FFD700" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 48 48'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <ellipse cx='24' cy='30' rx='10' ry='14' fill={color} opacity='0.9' />
      <ellipse cx='24' cy='20' rx='10' ry='8' fill={color} opacity='0.6' />
      <ellipse cx='24' cy='20' rx='7' ry='5' fill='white' opacity='0.2' />
    </svg>
  );
}
