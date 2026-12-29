const icons={
 star:'M16 1 L18 12 26 6 20 14 31 16 20 18 26 26 18 20 16 31 14 20 6 26 12 18 1 16 12 14 6 6 14 12 Z',
 loom:'M4 4H28M4 28H28M6 2V30M26 2V30M10 5V27M14 5V27M18 5V27M22 5V27M3 18L27 11L23 15Z',
 up:'M1 27L12 10L18 19L22 14L31 27M8 27L17 21L12 16M17 10V3H26L22 6L26 9H17',
 down:'M2 26V14Q16 -9 30 14V26M8 14H13V18H18V22H23V26H28M21 6L20 13L17 6',
 eye:'M2 16Q16 0 30 16Q16 32 2 16ZM21 16A5 5 0 1 0 11 16A5 5 0 1 0 21 16M16 1V5M16 27V31M6 4L9 8M26 4L23 8',
 scroll:'M7 5H26Q32 5 29 10H24M7 5Q1 5 4 10H9V25Q9 30 4 28Q1 26 4 23H23V9Q23 5 26 5M7 28H21Q26 28 23 23M12 12H20M12 16H18',
 redraw:'M27 13A11 11 0 1 0 26 21M28 5L28 14L19 12',
 xp:'M16 30L16 4M16 26Q4 26 4 16Q15 17 16 26M16 20Q28 20 28 10Q17 11 16 20M16 14Q6 12 8 3Q17 6 16 14M16 9Q18 2 23 2Q23 9 16 9',
 crown:'M4 10L11 17L16 6L21 17L28 10L25 24H7ZM8 28H24',
 strike:'M4 28L10 22M5 17L15 27M9 20L23 5L29 3L27 9L12 23Z',
 ward:'M16 2L28 7V14Q28 24 16 30Q4 24 4 14V7ZM16 7V24',
 mend:'M16 29Q7 6 28 3Q30 21 16 22L24 10M14 22Q3 19 3 9Q12 10 14 22',
 bind:'M10 20L22 12M12 13Q25 -5 29 8Q31 14 22 19M10 13Q-4 23 6 28Q13 31 20 19',
 rewrite:'M16 16C-2 -9 -2 41 16 16C34 -9 34 41 16 16'
}
export function Icon({name}:{name:string}){
 const code=name==='insight'?'eye':name
 return <svg className="sigil" viewBox="0 0 32 32" aria-hidden="true" fill={code==='star'?'currentColor':'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={icons[code as keyof typeof icons]??icons.star}/></svg>
}
export function Coin({n}:{n:number}){
 return <span className="currency" title="Stardust" aria-label={n+' stardust'}><Icon name="star"/>{n}</span>
}

export function Pearl({n}:{n:number}){
 return <span className="currency" title="Moon pearls · campaign rewards" style={{color:'#b9faff'}}><svg width="1.25em" height="1.25em" viewBox="0 0 24 24"><circle cx="12" cy="11" r="8" fill="#6094bd" stroke="#cffeff"/><circle cx="10" cy="9" r="4" fill="#dcffff"/><path d="M1 11Q12 29 23 11Q12 36 1 11" fill="#ffd285"/></svg>{n}</span>
}
