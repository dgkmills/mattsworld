/* The magic castle: Matt's World exactly as it was in 2025, kept in the 2025 folder. */
PLACES['2025'] = {
  title: '2025',
  open(box) { box.append(el('<iframe class="then" src="2025/index.html" title="Matt\'s World in 2025" sandbox="allow-scripts allow-same-origin allow-presentation" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>')); sayOnce('then'); },
};
