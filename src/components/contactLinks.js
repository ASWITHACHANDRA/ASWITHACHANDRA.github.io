import { TbBrandGithub, TbBrandLinkedin, TbMail, TbPhone } from 'react-icons/tb'
import { profile } from '../data'

export const contactLinks = [
  { label: 'Email', value: profile.email, short: profile.email, href: `mailto:${profile.email}`, Icon: TbMail },
  { label: 'Phone', value: profile.phone, short: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, Icon: TbPhone },
  { label: 'LinkedIn', value: 'aswitha-chandra-edupuganti', short: 'LinkedIn', href: profile.linkedin, Icon: TbBrandLinkedin, external: true },
  { label: 'GitHub', value: 'ASWITHACHANDRA', short: 'GitHub', href: profile.github, Icon: TbBrandGithub, external: true },
]
