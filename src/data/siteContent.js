import accessAnywhereIcon from '../assets/icon-access-anywhere.svg'
import securityIcon from '../assets/icon-security.svg'
import collaborationIcon from '../assets/icon-collaboration.svg'
import anyFileIcon from '../assets/icon-any-file.svg'
import profile1 from '../assets/profile-1.jpg'
import profile2 from '../assets/profile-2.jpg'
import profile3 from '../assets/profile-3.jpg'

export const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
]

export const features = [
  {
    title: 'Access your files, anywhere',
    description:
      'The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere.',
    icon: accessAnywhereIcon,
  },
  {
    title: 'Security you can trust',
    description:
      '2-factor authentication and user-controlled encryption are built in so your files stay safe and private.',
    icon: securityIcon,
  },
  {
    title: 'Real-time collaboration',
    description:
      'Share files and folders with friends, family, and colleagues for live collaboration without extra setup.',
    icon: collaborationIcon,
  },
  {
    title: 'Store any type of file',
    description:
      'Store and share everything from holiday photos to work documents with cloud storage that scales with you.',
    icon: anyFileIcon,
  },
]

export const testimonials = [
  {
    quote:
      'lorem ipsum dolor sit amet consectetur adipisicing elit. Illo distinctio doloribus laborum, reiciendis, aut temporibus quis dicta enim nam fuga possimus delectus ipsum reprehenderit inventore porro quas molestias? Alias, ad?',
    name: 'user1',
    role: 'CEO',
    avatar: profile1,
  },
  {
    quote:
      'lorem ipsum dolor sit amet consectetur adipisicing elit. Illo distinctio doloribus laborum, reiciendis, aut temporibus quis dicta enim nam fuga possimus delectus ipsum reprehenderit inventore porro quas molestias? Alias, ad?',
    name: ' user2',
    role: 'CEO',
    avatar: profile2,
  },
  {
    quote:
      'lorem ipsum dolor sit amet consectetur adipisicing elit. Illo distinctio doloribus laborum, reiciendis, aut temporibus quis dicta enim nam fuga possimus delectus ipsum reprehenderit inventore porro quas molestias? Alias, ad?',
    name: 'user3',
    role: 'CEO',
    avatar: profile3,
  },
]

export const footerLinks = {
  primary: [
    { label: 'About Us', href: '#' },
    { label: 'Jobs', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  secondary: [
    { label: 'Contact Us', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Privacy', href: '#' },
  ],
}
