
const SocialMedia = () => {
  return (
    <div>
      <h3 className="text-xl font-bold mb-6">Follow Us</h3>
      <div className="flex gap-6">
        <a
          href="#"
          aria-label="Facebook"
          className="hover:opacity-80 transition-opacity"
        >
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 5 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.61.77-1.61 1.56v1.88h2.74l-.44 2.89h-2.3V21.88C18.34 21.12 22 17 22 12z" />
          </svg>
        </a>
        <a
          href="#"
          aria-label="Instagram"
          className="hover:opacity-80 transition-opacity"
        >
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm4.5-3a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
          </svg>
        </a>
        <a
          href="#"
          aria-label="Twitter"
          className="hover:opacity-80 transition-opacity"
        >
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.27 4.27 0 0 0 1.88-2.36 8.49 8.49 0 0 1-2.7 1.03 4.24 4.24 0 0 0-7.24 3.87A12.03 12.03 0 0 1 3.16 4.6a4.24 4.24 0 0 0 1.31 5.66c-.66-.02-1.29-.2-1.84-.5v.05a4.24 4.24 0 0 0 3.4 4.16c-.48.13-.98.2-1.5.2-.36 0-.72-.03-1.07-.1a4.24 4.24 0 0 0 3.96 2.95A8.5 8.5 0 0 1 2 19.54 12.02 12.02 0 0 0 8.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.35-.01-.53A8.36 8.36 0 0 0 22.46 6z" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default SocialMedia;
