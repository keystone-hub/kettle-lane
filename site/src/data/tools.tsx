import type { ReactNode } from 'react';

export interface Tool {
  id: string;
  number: string;
  name: string;
  goodFor: string;
  about: string;
  bring: string;
  onShelf: boolean;
  backOn?: string;
  picture: ReactNode;
}

const draw = (children: ReactNode) => (
  <svg viewBox="0 0 120 80" width="100%" height="100%" fill="currentColor" aria-hidden="true">
    {children}
  </svg>
);

/** All made up. */
export const tools: Tool[] = [
  {
    id: 'drill',
    number: '014',
    name: 'Drill',
    goodFor: 'For holes in wood, brick and concrete.',
    about: 'With a box of drill bits from 3 to 12 millimetres. Two full batteries, so you can keep going.',
    bring: 'A bag. The case is heavy.',
    onShelf: true,
    picture: draw(
      <>
        <path d="M22 16h52a8 8 0 0 1 8 8v10a8 8 0 0 1-8 8H58l5 24H42l-7-24H22a8 8 0 0 1-8-8V24a8 8 0 0 1 8-8Z" />
        <path d="M82 23h10v12H82zM92 27h22v4H92z" />
      </>,
    ),
  },
  {
    id: 'sander',
    number: '022',
    name: 'Sander',
    goodFor: 'For smooth doors, tables and floors.',
    about: 'Works on wood and old paint. You get five sheets of sandpaper, from rough to fine.',
    bring: 'A dust mask.',
    onShelf: true,
    picture: draw(
      <>
        <path d="M30 40c0-16 12-24 30-24h22a10 10 0 0 1 0 20H66v4h26v14H22V40Z" />
        <path d="M18 58h78v8H18z" opacity=".45" />
      </>,
    ),
  },
  {
    id: 'ladder',
    number: '003',
    name: 'Ladder',
    goodFor: 'For gutters, high windows and ceilings.',
    about: 'Six metres when it is open, two metres when it is folded. Stands on its own.',
    bring: 'Someone to help you carry it.',
    onShelf: false,
    backOn: 'Saturday',
    picture: draw(
      <path d="M46 6h7l-3 18h20L67 6h7l12 68h-7l-2.300-13H43.300L41 74h-7Zm3 24-1.800 10h25.600L71 30Zm-2.800 16-1.700 9h31l-1.700-9Z" />,
    ),
  },
  {
    id: 'sewing-machine',
    number: '031',
    name: 'Sewing machine',
    goodFor: 'For curtains, repairs and costumes.',
    about: 'Easy to start with. Eight stitches, and a card in the box that shows how to thread it.',
    bring: 'Your own thread and fabric.',
    onShelf: true,
    picture: draw(
      <>
        <path d="M22 14h66a10 10 0 0 1 10 10v32H78V34H44v10H26V34h-4Z" />
        <path d="M33 46h4v10h-4z" />
        <path d="M14 58h92v10H14z" opacity=".45" />
      </>,
    ),
  },
  {
    id: 'pressure-washer',
    number: '018',
    name: 'Pressure washer',
    goodFor: 'For patios, bikes and garden chairs.',
    about: 'With a hose of eight metres. It needs a tap outside and a normal socket.',
    bring: 'Old shoes. Your feet get wet.',
    onShelf: true,
    picture: draw(
      <>
        <path d="M34 10h26a6 6 0 0 1 6 6v42H28V16a6 6 0 0 1 6-6Z" />
        <circle cx="36" cy="64" r="9" />
        <circle cx="60" cy="64" r="9" opacity=".45" />
        <path d="M66 30c18 0 10 26 24 26h4V44h-6v-6h22v6h-8v18H90c-20 0-12-26-24-26Z" />
      </>,
    ),
  },
  {
    id: 'party-tent',
    number: '009',
    name: 'Party tent',
    goodFor: 'For a birthday when it might rain.',
    about: 'Three by three metres. Two people put it up in about twenty minutes.',
    bring: 'A car or a cargo bike.',
    onShelf: false,
    backOn: 'Wednesday',
    picture: draw(
      <>
        <path d="M60 8 104 34H16Z" />
        <path d="M16 36h88v8H16z" opacity=".45" />
        <path d="M18 44h5v30h-5zM97 44h5v30h-5z" />
      </>,
    ),
  },
];

export const findTool = (id?: string) => tools.find((tool) => tool.id === id);
