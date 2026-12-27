import { useRef } from 'react';
import { FILES } from './data/files';
import { useCompact } from './hooks/useCompact';
import { useIde } from './hooks/useIde';
import { useTheme } from './hooks/useTheme';
import { Explorer } from './components/Explorer';
import { Outline } from './components/Outline';
import { Pager } from './components/Pager';
import { Palette } from './components/Palette';
import { StatusBar } from './components/StatusBar';
import { TabStrip } from './components/TabStrip';
import { TopBar } from './components/TopBar';
import { renderRoute } from './routes';

export function App() {
  const shellRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);

  const compact = useCompact(shellRef);
  const ide = useIde(paneRef, compact);
  const { theme, toggleTheme } = useTheme();

  const meta = ide.active ? FILES[ide.active] : null;
  const showOutline = !compact && !!meta && meta.toc.length > 0;

  return (
    <div className={compact ? 'shell is-compact' : 'shell'} ref={shellRef}>
      <div className="shell__body">
        {ide.sidebarOpen ? (
          <Explorer
            active={ide.active}
            expanded={ide.expanded}
            rootOpen={ide.rootOpen}
            width={ide.sidebarW}
            overlay={compact}
            resizable={!compact}
            onOpen={ide.open}
            onToggleFolder={ide.toggleFolder}
            onToggleRoot={ide.toggleRoot}
            onHide={ide.toggleSidebar}
            onSearch={ide.openPalette}
            onStartResize={ide.startResize}
          />
        ) : null}

        {compact && ide.sidebarOpen ? (
          <button
            type="button"
            className="scrim"
            onClick={ide.toggleSidebar}
            aria-label="Close the file explorer"
          />
        ) : null}

        <main className="main">
          {compact ? (
            <TopBar active={ide.active} onMenu={ide.toggleSidebar} onSearch={ide.openPalette} />
          ) : (
            <TabStrip
              tabs={ide.tabs}
              active={ide.active}
              showReveal={!ide.sidebarOpen}
              onOpen={ide.open}
              onClose={ide.closeTab}
              onReveal={ide.toggleSidebar}
            />
          )}

          {!compact && meta ? (
            <div className="crumb">
              <span>{meta.crumb}</span>
            </div>
          ) : null}

          <div className="pane pf-scroll" ref={paneRef}>
            {ide.active && meta ? (
              <div className="pane__inner">
                <div className="pane__col">
                  {renderRoute(ide.active, ide.open)}
                  <Pager prevId={ide.prevId} nextId={ide.nextId} onGo={ide.open} />
                  <footer className="colophon">
                    © {Math.max(2027, new Date().getFullYear())} Aryan Kamal. All Rights Reserved.
                  </footer>
                </div>
                {showOutline ? <Outline items={meta.toc} /> : null}
              </div>
            ) : (
              <div className="empty">
                <div>No file open</div>
                <button type="button" className="empty__btn" onClick={ide.openPalette}>
                  ⌘P &nbsp;open a file
                </button>
              </div>
            )}
          </div>
        </main>
      </div>

      <StatusBar
        compact={compact}
        openCount={ide.tabs.length}
        lang={meta?.lang ?? '-'}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSearch={ide.openPalette}
      />

      {ide.paletteOpen ? (
        <Palette
          query={ide.query}
          hasQuery={ide.hasQuery}
          results={ide.results}
          onQuery={ide.setQuery}
          onPick={ide.open}
          onClose={ide.closePalette}
        />
      ) : null}
    </div>
  );
}
