import React from "react";
export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container-app py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="muted">© {new Date().getFullYear()} FilmHub</p>
        <p className="muted">Built with ❤️ React + TMDB</p>
      </div>
    </footer>
  );
}
