export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-bold text-lg">
            <span className="text-blue">JONAH</span> VASQUEZ
          </p>
          <p className="text-sm text-gray-500">
            Licensed NYC Real Estate Advisor
          </p>
        </div>
        <div className="text-sm text-gray-500 text-center sm:text-right">
          <p>jonah@jonahvasquez.com</p>
          <p>(212) 555-0199</p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto mt-8 pt-6 border-t border-white/5 text-center text-xs text-gray-600">
        &copy; {new Date().getFullYear()} Jonah Vasquez. All rights reserved.
      </div>
    </footer>
  );
}
