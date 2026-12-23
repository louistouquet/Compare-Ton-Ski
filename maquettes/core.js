// Shared by the three mock-ups: reading the records and deciding what may be compared.
(() => {
  const skis = window.SKIS;
  const byId = Object.fromEntries(skis.map((ski) => [ski.id, ski]));

  // Pixel positions read on the untouched Fischer photos. The length is the one printed on the ski.
  const photos = {
    'fischer-ranger-96': {
      src: 'images/fischer-ranger-96-dessus.webp',
      size: 173,
      credit: '© Fischer Sports GmbH',
      top: 204,
      bottom: 1792,
      left: 627,
      right: 869,
      tip: 312,
      waist: 1051,
      tail: 1654,
    },
    'fischer-ranger-102': {
      src: 'images/fischer-ranger-102-dessus.webp',
      size: 183,
      credit: '© Fischer Sports GmbH',
      top: 154,
      bottom: 1842,
      left: 607,
      right: 882,
      tip: 270,
      waist: 1045,
      tail: 1690,
    },
  };

  const keys = ['length', 'tip', 'waist', 'tail', 'radius', 'weight'];
  const labels = {
    length: 'Longueur',
    tip: 'Spatule',
    waist: 'Patin',
    tail: 'Talon',
    radius: 'Rayon',
    weight: 'Poids',
  };
  const units = { length: 'cm', tip: 'mm', waist: 'mm', tail: 'mm', radius: 'm', weight: 'g' };
  const fields = {
    tip: 'tipWidthMm',
    waist: 'waistWidthMm',
    tail: 'tailWidthMm',
    radius: 'sidecutRadiusM',
    weight: 'weight',
  };
  const help = {
    length: 'La longueur annoncée par la marque pour cette taille.',
    tip: 'La largeur la plus grande à l’avant du ski.',
    waist:
      'La largeur au milieu, sous la chaussure. C’est le nombre que beaucoup de modèles portent dans leur nom.',
    tail: 'La largeur la plus grande à l’arrière du ski.',
    radius:
      'Le bord du ski est creusé en arc de cercle. Le rayon est celui de ce cercle : plus il est petit, plus l’arc est serré.',
    weight:
      'Les marques ne pèsent pas toutes la même chose : un ski ou la paire, avec ou sans fixation.',
  };

  const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
  const num = (value) => nf.format(value);
  /** French typography: no line break before « : ; ? ! ». */
  const fr = (text) => text.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
  const fmt = (key, value) => `${num(value)} ${units[key]}`;

  const basis = ({ per, binding }) => {
    const what = { ski: 'un ski', pair: 'la paire', unspecified: 'ski ou paire : non précisé' }[
      per
    ];
    const with_ = {
      included: 'avec fixation',
      excluded: 'sans fixation',
      unspecified: 'fixation : non précisée',
    }[binding];
    return fr(`${what}, ${with_}`);
  };

  // One published quantity for one ski in one length. `plain` is false when the figure has a catch.
  const read = (ski, lengthCm, key) => {
    const size = ski.sizes.find((entry) => entry.lengthCm === lengthCm);
    const any = Object.values(size.specs)[0]?.source ?? Object.values(ski.specs)[0]?.source;
    if (key === 'length') return { value: lengthCm, plain: true, source: any };
    const own = size.specs[fields[key]];
    const fact = own ?? ski.specs[fields[key]];
    if (!fact) {
      const zones = key === 'radius' && (size.specs.sidecutRadiiM ?? ski.specs.sidecutRadiiM);
      if (zones) {
        const list = ['tip', 'front', 'centre', 'tail']
          .filter((zone) => zones.value[zone])
          .map((zone) => num(zones.value[zone]));
        return {
          zones: list,
          plain: false,
          catch: `un rayon par zone, de la spatule au talon : ${list.join(', ')} m`,
          source: zones.source,
        };
      }
      return { plain: false, catch: 'non publié pour cette taille', source: any };
    }
    const out = { value: fact.value, plain: true, source: fact.source, on: fact.retrievedOn };
    if (key === 'weight') {
      out.value = fact.value.grams;
      out.basis = basis(fact.value);
      out.group = `${fact.value.per}/${fact.value.binding}`;
      out.plain = !out.group.includes('unspecified');
      out.catch = out.basis;
      out.tolerance = fact.value.toleranceGrams;
    } else if (!own) {
      out.plain = false;
      out.catch = 'publié une seule fois pour le modèle, sans dire pour quelle taille';
    }
    if (key === 'radius') {
      const kind = (own ? size.specs : ski.specs).sidecutRadiusKind;
      if (kind) {
        out.plain = false;
        out.catch = {
          average: 'rayon moyen',
          above: 'affiché « supérieur à »',
          centre: 'rayon de la zone centrale seulement',
        }[kind];
      }
    }
    return out;
  };

  const compare = (key, a, b) => {
    const [x, y] = [read(a.ski, a.size, key), read(b.ski, b.size, key)];
    const comparable = x.plain && y.plain && (key !== 'weight' || x.group === y.group);
    if (comparable) return { ok: true, x, y, diff: Math.round((y.value - x.value) * 10) / 10 };
    const said = [
      [a, x],
      [b, y],
    ]
      .filter(([, fact]) => key === 'weight' || !fact.plain)
      .map(([side, fact]) => `${side.ski.brand} : ${fact.catch ?? 'valeur simple'}`);
    return { ok: false, x, y, why: [...new Set(said)].join('. ') };
  };

  // A sentence that never says more than the subtraction.
  const more = {
    length: 'plus long',
    tip: 'plus large',
    waist: 'plus large',
    tail: 'plus large',
    radius: 'de plus',
    weight: 'plus lourd',
  };
  const sentence = (key, a, b) => {
    const result = compare(key, a, b);
    if (!result.ok && key === 'weight') {
      return fr(
        [result.x, result.y].every((fact) => fact.plain)
          ? 'Pas de différence calculée : les deux marques ne pèsent pas la même chose.'
          : 'Pas de différence calculée : on ne sait pas exactement ce qui est pesé.',
      );
    }
    if (!result.ok) return fr(`Pas de différence calculée. ${result.why}.`);
    if (result.diff === 0) return 'Aucune différence publiée.';
    const winner = result.diff > 0 ? b : a;
    return fr(`${winner.ski.model} : ${fmt(key, Math.abs(result.diff))} ${more[key]}.`);
  };

  const state = {
    a: { id: 'fischer-ranger-96', size: 173 },
    b: { id: 'fischer-ranger-102', size: 183 },
  };
  const parse = () => {
    const query = new URLSearchParams(location.hash.slice(1));
    for (const slot of ['a', 'b']) {
      const [id, size] = (query.get(slot) ?? '').split(':');
      if (byId[id]) pick(slot, id, Number(size));
    }
  };
  const pick = (slot, id, wanted) => {
    const lengths = byId[id].sizes.map((entry) => entry.lengthCm);
    const target = wanted || state[slot].size;
    state[slot] = {
      id,
      size: lengths.reduce((best, cm) =>
        Math.abs(cm - target) < Math.abs(best - target) ? cm : best,
      ),
    };
  };
  const side = (slot) => ({ ski: byId[state[slot].id], size: state[slot].size });

  const listeners = [];
  const emit = () => {
    history.replaceState(
      null,
      '',
      `#a=${state.a.id}:${state.a.size}&b=${state.b.id}:${state.b.size}`,
    );
    for (const listener of listeners) listener(side('a'), side('b'));
  };
  const choose = (slot, id, size) => {
    pick(slot, id, size);
    emit();
  };

  // Native selects: two per ski, grouped by brand.
  const mountPickers = () => {
    for (const box of document.querySelectorAll('[data-pick]')) {
      const slot = box.dataset.pick;
      const which = slot === 'a' ? 'Premier ski' : 'Second ski';
      const brands = [...new Set(skis.map((ski) => ski.brand))];
      box.innerHTML = `<select class="pick-model" aria-label="${which}">${brands
        .map(
          (brand) =>
            `<optgroup label="${brand}">${skis
              .filter((ski) => ski.brand === brand)
              .map(
                (ski) =>
                  `<option value="${ski.id}">${'short' in box.dataset ? '' : `${ski.brand} `}${ski.model}</option>`,
              )
              .join('')}</optgroup>`,
        )
        .join(
          '',
        )}</select><select class="pick-size" aria-label="Taille du ${which.toLowerCase()}"></select>`;
      const [model, size] = box.children;
      if ('short' in box.dataset)
        box.insertAdjacentHTML('afterbegin', '<span class="pick-brand"></span>');
      model.onchange = () => choose(slot, model.value);
      size.onchange = () => choose(slot, state[slot].id, Number(size.value));
      listeners.push(() => {
        model.value = state[slot].id;
        if ('short' in box.dataset) box.firstChild.textContent = byId[state[slot].id].brand;
        size.innerHTML = byId[state[slot].id].sizes
          .map(({ lengthCm }) => `<option value="${lengthCm}">${num(lengthCm)} cm</option>`)
          .join('');
        size.value = String(state[slot].size);
      });
    }
  };

  /**
   * The ski at `scale` pixels per centimetre. With a photo: the whole untouched file, sized so the
   * photographed length is true. Without one: a plank as long as published and as wide as
   * the waist, with the tip and tail widths at its ends. Never an invented outline.
   */
  const draw = ({ ski, size }, scale) => {
    const photo = photos[ski.id];
    if (photo) {
      const k = (photo.size * scale) / (photo.bottom - photo.top);
      const at = (y) => (y - photo.top) * k;
      return {
        photo,
        height: photo.size * scale,
        width: (photo.right - photo.left) * k,
        at: { tip: at(photo.tip), waist: at(photo.waist), tail: at(photo.tail) },
        html: `<img src="${photo.src}" width="1500" height="2000" alt="${ski.brand} ${ski.model}, photo de la paire en ${photo.size} cm vue de dessus" style="width:${1500 * k}px;height:${2000 * k}px;left:${-photo.left * k}px;top:${-photo.top * k}px">`,
      };
    }
    const height = size * scale;
    const mm = (key) => (read(ski, size, key).value / 10) * scale;
    const [tip, waist, tail] = [mm('tip'), mm('waist'), mm('tail')];
    const width = Math.max(tip, tail);
    const bar = Math.max(4, 3.2 * scale);
    const at = { tip: bar / 2, waist: height / 2, tail: height - bar / 2 };
    const rect = (w, y) =>
      `<rect class="cap-${w === waist ? 'waist' : 'end'}" x="${(width - w) / 2}" y="${y - bar / 2}" width="${w}" height="${bar}"/>`;
    return {
      height,
      width,
      at,
      html: `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${ski.brand} ${ski.model} : schéma à l’échelle, longueur et trois largeurs"><rect class="spine" x="${(width - waist) / 2}" y="0" width="${waist}" height="${height}"/>${rect(tip, at.tip)}${rect(waist, at.waist)}${rect(tail, at.tail)}</svg>`,
    };
  };

  const caption = ({ ski, size }) => {
    const photo = photos[ski.id];
    if (!photo)
      return fr(
        'Pas encore de photo autorisée. Schéma à l’échelle : longueur et largeurs, pas la vraie forme.',
      );
    return size === photo.size
      ? `Photo de la taille ${photo.size}, à l’échelle. ${photo.credit}`
      : `La photo montre la taille ${photo.size}, pas la ${num(size)}. ${photo.credit}`;
  };

  const factText = (key, fact) => {
    if (fact.value === undefined) return fact.catch;
    const tolerance = fact.tolerance ? ` ± ${fact.tolerance} g` : '';
    return `<b>${fmt(key, fact.value)}</b>${tolerance}${fact.catch ? ` <small>${fact.catch}</small>` : ''}`;
  };

  const table = (a, b) => {
    const link = (side_, fact) =>
      `<a href="${fact.source}" rel="noopener">${side_.ski.brand} ${side_.ski.model}</a>, lue le ${new Date(fact.on).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`;
    return `<table><thead><tr><th scope="col">Grandeur</th><th scope="col">${a.ski.model}</th><th scope="col">${b.ski.model}</th><th scope="col">Différence</th></tr></thead><tbody>${keys
      .map((key) => {
        const result = compare(key, a, b);
        return `<tr><th scope="row">${labels[key]}</th><td data-label="${a.ski.model}">${factText(key, result.x)}</td><td data-label="${b.ski.model}">${factText(key, result.y)}</td><td data-label="Différence">${sentence(key, a, b)}</td></tr>`;
      })
      .join(
        '',
      )}</tbody></table><p class="sources">Valeurs publiées par les marques : ${link(a, compare('waist', a, b).x)} ; ${link(b, compare('waist', a, b).y)}.</p>`;
  };

  window.CTS = {
    fr,
    skis,
    photos,
    keys,
    labels,
    units,
    help,
    num,
    fmt,
    read,
    compare,
    sentence,
    draw,
    caption,
    table,
    choose,
    side,
    state,
    start(render) {
      parse();
      mountPickers();
      listeners.push(render);
      emit();
      let width = innerWidth;
      addEventListener('resize', () => {
        // Mobile browsers fire resize when their bar hides: only the width changes the layout.
        if (innerWidth === width && matchMedia('(pointer: coarse)').matches) return;
        width = innerWidth;
        emit();
      });
      addEventListener('hashchange', () => {
        parse();
        emit();
      });
    },
  };
})();
