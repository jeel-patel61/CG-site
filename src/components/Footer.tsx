export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} Global Trade Solutions. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Connecting businesses worldwide with quality products and reliable service
          </p>
        </div>
      </div>
    </footer>
  );
}
