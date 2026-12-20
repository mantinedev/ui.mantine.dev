import Link from 'next/link';
import { AppShell, Container, Group, RemoveScroll, Tooltip } from '@mantine/core';
import {
  DiscordControl,
  GithubControl,
  SearchControl,
  SearchMobileControl,
  SupportControl,
} from '@mantinex/mantine-header';
import { MantineLogo } from '@mantinex/mantine-logo';
import { meta } from '@mantinex/mantine-meta';
import { searchHandlers } from '../Search';
import { ThemeControl } from '../ThemeControl/ThemeControl';
import classes from './Shell.module.css';

interface ShellProps {
  children: React.ReactNode;
}

export function Shell({ children }: ShellProps) {
  return (
    <AppShell header={{ height: 60 }}>
      <AppShell.Header className={RemoveScroll.classNames.zeroRight}>
        <Container size="xl" px="md" className={classes.inner}>
          <Link href="/" className="mantine-focus-auto" aria-label="Mantine UI home page">
            <MantineLogo variant="ui.mantine.dev" size={30} />
          </Link>

          <Tooltip.Group openDelay={600} closeDelay={100}>
            <Group visibleFrom="sm" gap="xs">
              <SearchControl onClick={searchHandlers.open} />
              <DiscordControl link={meta.discordLink} />
              <SupportControl />
              <GithubControl link={meta.gitHubLinks.mantineUi} />
              <ThemeControl />
            </Group>
          </Tooltip.Group>

          <Group hiddenFrom="sm">
            <SearchMobileControl onSearch={searchHandlers.open} />
            <ThemeControl />
          </Group>
        </Container>
      </AppShell.Header>
      <AppShell.Main>
        <div className={classes.main}>{children}</div>
      </AppShell.Main>
    </AppShell>
  );
}
