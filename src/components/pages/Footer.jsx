export default function Footer() {
    const currentYear = new Date().getFullYear();
  
    return (
      <footer className="border-t border-gray-800 bg-[#0B0F19] mt-24">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} Restore.fy. Advanced Deep Learning for Facial Reconstruction.</p>
          <p className="mt-2 text-xs opacity-60">Built entirely with cloud serverless architecture.</p>
        </div>
      </footer>
    );
  }