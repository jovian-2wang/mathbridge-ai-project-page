export type Interest = 'sports' | 'music' | 'cooking';

// All quantities are derived from the scenario. The slider changes the target,
// while the observed shooting record, song duration and recipe stay fixed.
export function mixed(value: number): string {
  const units = Math.round(value * 16), whole = Math.floor(units / 16), remainder = units % 16;
  if (!remainder) return String(whole);
  const glyphs:Record<number,string>={2:'⅛',4:'¼',6:'⅜',8:'½',10:'⅝',12:'¾',14:'⅞'};
  if (glyphs[remainder]) return `${whole || ''}${glyphs[remainder]}`;
  return `${whole ? whole+' ' : ''}${remainder}/16`;
}

export const settings = {
  sports: {title:'ON YOUR COURT',skill:'Ratios & percentages',unit:'Future free-throw attempts',min:20,max:60,step:4,initial:40},
  music: {title:'IN YOUR MUSIC STUDIO',skill:'Fractions & time',unit:'Listening time · minutes',min:20,max:50,step:5,initial:35},
  cooking: {title:'IN YOUR COSY KITCHEN',skill:'Proportional recipes',unit:'Muffins to bake',min:8,max:24,step:2,initial:12},
};

export function scenario(interest: Interest, target: number) {
  if (interest === 'sports') {
    const made=18, attempts=24, rate=made/attempts, expected=rate*target;
    return {
      metrics:{made,attempts,rate,expected}, sceneResult:`${expected} / ${target}`,sceneDetail:'at the same rate',
      result:`${expected} expected makes`,method:`18 / 24 = 75% · ${target} × ¾ = ${expected}`,
      description:`The shot record shows 18 makes and 6 misses out of 24 attempts. At the same 75 percent rate, expect ${expected} makes in ${target} attempts.`,
      en:`I made 18 of 24 free throws. At the same shooting rate, how many would I make in ${target} attempts? How does a percentage help?`,
      zh:`我罚球 24 次命中 18 次。按同样的命中率，投 ${target} 次预计能进几个？怎样用百分比来推算？`,
      es:`Encesté 18 de 24 tiros libres. Con el mismo porcentaje de acierto, ¿cuántos encestaría en ${target} intentos?`,
      explanationEn:`18/24 simplifies to 3/4, or 75%. Apply that proportion to ${target} attempts: ${target} × 3/4 = ${expected}. This is a projection at the same rate, not a guarantee.`,
      explanationZh:`18/24 约成 3/4，也就是 75%。把同一比例用于 ${target} 次投篮：${target} × 3/4 = ${expected}。这是按同样命中率作出的推算，不是保证。`,
      explanationEs:`18/24 se simplifica a 3/4, o 75%. Aplica esa proporción: ${target} × 3/4 = ${expected}. Es una proyección al mismo ritmo, no una garantía.`,
    };
  }
  if (interest === 'music') {
    const playlist=12, duration=15/4, completed=Math.min(playlist,Math.floor(target/duration)),used=completed*duration,left=target-used;
    return {
      metrics:{playlist,duration,completed,used,left},sceneResult:`${completed} songs`,sceneDetail:`${mixed(left)} min left`,
      result:`${completed} complete songs`,method:`${target} − ${completed} × 3¾ = ${mixed(left)} minutes left`,
      description:`A playlist of 12 songs, each 3 and three-quarter minutes long. ${completed} highlighted records fit into ${target} minutes, leaving ${mixed(left)} minutes.`,
      en:`My playlist has 12 songs, each 3¾ minutes long. With ${target} minutes to listen, how many whole songs fit, and how much time is left?`,
      zh:`歌单有 12 首歌，每首长 3¾ 分钟。我有 ${target} 分钟，能完整听完几首，还剩多少时间？`,
      es:`Mi lista tiene 12 canciones de 3¾ minutos. Si tengo ${target} minutos, ¿cuántas canciones completas caben y cuánto tiempo sobra?`,
      explanationEn:`Divide ${target} by 3¾ and keep only complete songs, up to the 12 in the playlist. ${completed} songs take ${mixed(used)} minutes, leaving ${mixed(left)} minutes.${completed<playlist?' The remaining time is shorter than one song.':' The whole playlist fits.'}`,
      explanationZh:`用 ${target} 除以 3¾，只取能完整听完的首数，最多为歌单中的 12 首。${completed} 首需要 ${mixed(used)} 分钟，还剩 ${mixed(left)} 分钟。${completed<playlist?'剩余时间不够听完下一首。':'整张歌单都能听完。'}`,
      explanationEs:`Divide ${target} entre 3¾ y cuenta solo canciones completas, hasta las 12 de la lista. ${completed} canciones duran ${mixed(used)} minutos; sobran ${mixed(left)} minutos.${completed<playlist?' No alcanza para otra canción completa.':' Cabe toda la lista.'}`,
    };
  }
  const baseServings=8,scale=target/baseServings,flour=1.5*scale,milk=.75*scale;
  return {
    metrics:{baseServings,scale,flour,milk},sceneResult:`${target} muffins`,sceneDetail:`scale × ${mixed(scale)}`,
    result:`${mixed(flour)} cups flour + ${mixed(milk)} cups milk`,method:`Scale both ingredients by ${target} / 8 = ${mixed(scale)}. Keep the 2 : 1 ratio.`,
    description:`Two measuring jugs on the same five-cup scale show ${mixed(flour)} cups of flour and ${mixed(milk)} cups of milk for ${target} muffins. Both ingredients scale by ${mixed(scale)}.`,
    en:`A recipe for 8 muffins uses 1½ cups of flour and ¾ cup of milk. I want ${target} muffins. How much of each keeps the same mixture?`,
    zh:`做 8 个松饼需要 1½ 杯面粉和 ¾ 杯牛奶。我要做 ${target} 个，两种材料各要多少才能保持原配比？`,
    es:`Para 8 muffins necesito 1½ tazas de harina y ¾ de taza de leche. Para ${target} muffins, ¿cuánto de cada ingrediente mantiene la proporción?`,
    explanationEn:`The scale factor is ${target}/8 = ${mixed(scale)}. Multiply both ingredients by it: 1½ × ${mixed(scale)} = ${mixed(flour)} cups of flour, and ¾ × ${mixed(scale)} = ${mixed(milk)} cups of milk. Scaling both preserves the mixture.`,
    explanationZh:`缩放倍数为 ${target}/8 = ${mixed(scale)}。两种材料都乘同一倍数：面粉 1½ × ${mixed(scale)} = ${mixed(flour)} 杯，牛奶 ¾ × ${mixed(scale)} = ${mixed(milk)} 杯。一起缩放才能保持配比。`,
    explanationEs:`El factor es ${target}/8 = ${mixed(scale)}. Multiplica ambos ingredientes: 1½ × ${mixed(scale)} = ${mixed(flour)} tazas de harina y ¾ × ${mixed(scale)} = ${mixed(milk)} tazas de leche. Así se conserva la mezcla.`,
  };
}
