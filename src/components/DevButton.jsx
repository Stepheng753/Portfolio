import DevBolts from "./DevBolts";

export const DEV_URL = "https://dev.stepheng753.com/";

export default function DevButton({ style }) {
    return (
        <a
            href={DEV_URL}
            className="dev-bolt relative isolate inline-block text-sm font-medium tracking-wide uppercase rounded-md border border-current px-3 py-1"
            style={style}
        >
            Dev
            <DevBolts />
        </a>
    );
}
