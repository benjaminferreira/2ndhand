/**
 * WaveDivider, the thick squiggle that splits a screen into parts. It's decoration, so screen
 * readers skip it.
 */
export default function WaveDivider() {
	return <div className="my-5 wave" aria-hidden="true" />;
}
