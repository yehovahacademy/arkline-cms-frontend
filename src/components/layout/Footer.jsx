import { APP_NAME } from '@/utils/constants';

export default function Footer() {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
    </footer>
  );
}
