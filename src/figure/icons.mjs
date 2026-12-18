// A single stroke style for the controls. All icon-only controls have a label.
const paths = {
  undo:'M9 5 3 11l6 6M4 11h10q7 0 7 8',
  redo:'M15 5l6 6-6 6M20 11H10q-7 0-7 8',
  open:'M3 18V5q0-1 1-1h5l3 3h7q1 0 1 1v2M3 19h16l3-9H6z',
  save:'M4 3h13l4 4v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4q0-1 1-1zM7 3v6h9V3M7 21v-8h10v8',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
  help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M9.3 9a2.7 2.7 0 1 1 4 2.3c-1.2.7-1.3 1.3-1.3 2.2M12 17h.01',
  add:'M12 5v14M5 12h14',
  star:'m12 3 2.8 5.8 6.5.9-4.7 4.5 1.2 6.4L12 17.5l-5.8 3.1 1.2-6.4-4.7-4.5 6.5-.9z',
  bookmark:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z',
  mirror:'M12 2v3m0 4v6m0 4v3M8 6 2 18h6zM16 6l6 12h-6z',
  pin:'M8 4h8M9 4v6l-4 5h14l-4-5V4m-3 11v6',
  swap:'M4 8h16l-4-4M20 16H4l4 4',
  pose:'M13 4a1.7 1.7 0 1 1-3.4 0A1.7 1.7 0 1 1 13 4M4 8l8 1 8-4m-8 4-2 6 6 1 2 5M10 15l-5 6',
  body:'M14.2 4a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0M3 8.5h18M8 9l1.5 5-1 7.5M16 9l-1.5 5 1 7.5M12 15v6.5',
  light:'M12 3v2m0 14v2M3 12h2m14 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  reset:'M4 11a8 8 0 1 1 1 6M4 5v6h6',
  check:'m5 12 4 4 10-10',
  chevron:'m6 9 6 6 6-6',
  left:'m14 6-6 6 6 6',
  right:'m10 6 6 6-6 6',
  focus:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  frame:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5M9 9h6v6H9z',
  expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  reduce:'M9 4v5H4m11-5v5h5m0 6h-5v5m-6 0v-5H4',
  grid:'M4 4h16v16H4zM9.3 4v16m5.4 0V4M4 9.3h16m0 5.4H4',
  points:'M9 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M19 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M8 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0M8.7 6.4l6.6 4.4m-.1 2.6-7.4 4.4',
  camera:'M8 7l2-3h4l2 3h4q1 0 1 1v11q0 1-1 1H4q-1 0-1-1V8q0-1 1-1zM15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
  trash:'M4 6h16M6 6l1 14h10l1-14M9 6V3h6v3m-5 4v6m4-6v6',
  close:'M5 5l14 14M19 5 5 19',
  stack:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  library:'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z',
  link:'M9 15l6-6m-5-2 2-2a5 5 0 1 1 7 7l-2 2m-3 3-2 2a5 5 0 1 1-7-7l2-2',
  eye:'M2 12q10-15 20 0-10 15-20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  ruler:'M4 4h16v16H4zM4 9h5M4 12h3M4 15h5',
  plus:'M12 5v14M5 12h14',
  minus:'M5 12h14',
  drag:'M12 3v18M3 12h18m-3-3 3 3-3 3M6 9l-3 3 3 3m3 3 3 3 3-3M9 6l3-3 3 3'
}
export function icon(name,size=17) {
  return '<svg class="fig-icon" aria-hidden="true" width="'+size+'" height="'+size+
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'
}
