import type { Picture } from '$lib/types';

// Drop a square photo at src/lib/assets/avatar.(jpg|png|webp) and it appears in the hero.
const found = import.meta.glob<{ default: Picture }>('$lib/assets/avatar.{jpg,jpeg,png,webp}', {
	eager: true,
	query: { enhanced: true }
});

export const avatar: Picture | undefined = Object.values(found)[0]?.default;
