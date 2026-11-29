import SocialLinks from './SocialLinks'
import { person } from '@/lib/site'

const Footer = () => (
  <footer className="border-t border-border">
    <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} {person.name}. All rights reserved.
      </p>
      <SocialLinks />
    </div>
  </footer>
)

export default Footer
