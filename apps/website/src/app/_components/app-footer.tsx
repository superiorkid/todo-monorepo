import Link from 'next/link';

const AppFooter = () => {
  return (
    <footer className="py-4 text-center text-sm text-gray-500 border-t border-gray-200">
      © {new Date().getFullYear()} Made with ❤️ by{' '}
      <Link
        href="https://github.com/superiorkid"
        target="_blank"
        className="underline hover:font-medium"
      >
        superiorkid
      </Link>
      .
    </footer>
  );
};

export default AppFooter;
