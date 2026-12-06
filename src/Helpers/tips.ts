import type { Tip } from '../store/GameStore';

const images = import.meta.glob<string>('../assets/tips/*.png', {
	eager: true,
	import: 'default',
});

const imageUrl = (name: string): string | null => images[`../assets/tips/${name}`] ?? null;

const resolveTip = (tip: Tip): { text: string; image: string | null } =>
	typeof tip === 'string'
		? { text: tip, image: null }
		: { text: tip.text ?? '', image: imageUrl(tip.image) };

export { resolveTip };
