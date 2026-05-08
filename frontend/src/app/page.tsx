import ParticlesBackground from "@/components/ParticlesBackground";
import FileUpload from "@/components/FileUpload";
import ShareButton from "@/components/ShareButton";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden">
      <ParticlesBackground />

      <div className="z-10 w-full max-w-4xl flex flex-col items-center">
        <div className="text-center space-y-6 mb-12">
          <div className="inline-block mb-2 px-3 py-1 rounded-full glass-panel text-xs font-medium tracking-wider text-gray-300 uppercase">
            Powered by Marker AI
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight">
            Document Intelligence
            <br />
            <span className="gradient-text">Reimagined</span>
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Convert PDF, PPTX, DOCX, and more into highly accurate Markdown, JSON, and HTML in seconds. State of the art AI models built for developers.
          </p>
        </div>

        <FileUpload />

        <div className="mt-16 flex items-center justify-center space-x-6">
          <ShareButton />
          <a
            href="https://github.com/datalab-to/marker"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors text-sm font-medium flex items-center space-x-2"
          >
            <span>View on GitHub</span>
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          </a>
        </div>
      </div>
    </main>
  );
}
