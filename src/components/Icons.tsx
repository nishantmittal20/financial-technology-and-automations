import { RiFileTextLine, RiHistoryLine, RiCalculatorLine, RiDownloadLine, RiExternalLinkLine, RiCheckLine, RiErrorWarningLine, RiSearchLine, RiSunLine, RiMoonLine, RiComputerLine, RiCodeSSlashLine, RiUserLine, RiTableLine, RiShieldCheckLine, RiGitBranchLine } from '@remixicon/react';

const icons = { document: RiFileTextLine, recorded: RiHistoryLine, calculator: RiCalculatorLine, download: RiDownloadLine, external: RiExternalLinkLine, check: RiCheckLine, warning: RiErrorWarningLine, search: RiSearchLine, light: RiSunLine, dark: RiMoonLine, system: RiComputerLine, code: RiCodeSSlashLine, user: RiUserLine, table: RiTableLine, shield: RiShieldCheckLine, workflow: RiGitBranchLine };
export type IconName = keyof typeof icons;
export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component aria-hidden="true" focusable="false" className={'ui-icon ' + className} />;
}
