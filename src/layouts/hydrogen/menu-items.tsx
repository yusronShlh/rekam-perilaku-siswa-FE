import { SlNote } from 'react-icons/sl';
import { FiDatabase } from 'react-icons/fi';
import { PiStudentFill } from 'react-icons/pi';
import { SiGoogleclassroom } from 'react-icons/si';
import { MdOutlineDashboard } from 'react-icons/md';
import { FaChalkboardTeacher } from 'react-icons/fa';

export const menuItems = [
  // label start
  {
    name: 'Overview',
  },
  // label end
  {
    name: 'Dashboard',
    href: '/admin/dashboard',
    icon: <MdOutlineDashboard />,
  },

  {
    name: 'Menu',
  },
  {
    name: 'Tipe Pelanggaran',
    href: '/admin/tipe-pelanggaran',
  },

  {
    name: 'Guru',
    href: '/admin/guru',
    icon: <FaChalkboardTeacher />,
  },

  {
    name: 'Kelas',
    href: '/admin/kelas',
    icon: <SiGoogleclassroom />,
  },
  {
    name: 'Siswa',
    href: '/admin/siswa',
    icon: <PiStudentFill />,
  },
  {
    name: 'Pelanggaran',
    href: '/admin/pelanggaran',
    icon: <SlNote />,
  },
];
