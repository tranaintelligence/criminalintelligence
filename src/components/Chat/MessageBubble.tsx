import React, { useState, useEffect, useMemo } from 'react';
import {
  User,
  Scale,
  ChevronDown,
  Clock,
  CalendarClock,
  ExternalLink,
  FileText,
  BookOpen,
} from 'lucide-react';
import { marked } from 'marked';
import type { ChatMessage, SourceChunk } from '@/lib/trana-types';

interface MessageBubbleProps {
  message: ChatMessage;
}

const formatMessageTime = (value: string): string | null => {
  // Older API records contain UTC timestamps without an offset.
  const normalizedValue = /(?:Z|[+-]\d{2}:?\d{2})$/.test(value) ? value : `${value}Z`;
  const date = new Date(normalizedValue);
  if (Number.isNaN(date.getTime())) return null;

  return `${new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date)} IST`;
};

const VERIFIED_QUOTE_STATUSES = new Set(['backend_verified', 'verified', 'source_verified']);

const OFFICIAL_ACT_URLS = {
  bns: 'https://www.mha.gov.in/sites/default/files/2024-04/250883_english_01042024.pdf',
  bnss: 'https://www.mha.gov.in/sites/default/files/2024-04/250884_2_english_01042024.pdf',
  bsa: 'https://www.mha.gov.in/sites/default/files/2024-04/250882_english_01042024_0.pdf',
} as const;

const OFFICIAL_ACT_PATTERNS: Array<[RegExp, string]> = [
  [/\bbharatiya\s+nyaya|\bbns\b/i, OFFICIAL_ACT_URLS.bns],
  [/\bbharatiya\s+nagarik|\bbnss\b/i, OFFICIAL_ACT_URLS.bnss],
  [/\bbharatiya\s+sakshya|\bbsa\b/i, OFFICIAL_ACT_URLS.bsa],
  [/\bindian\s+penal\s+code|\bipc\b/i, 'https://www.indiacode.nic.in/handle/123456789/2263'],
  [/code\s+of\s+criminal\s+procedure|\bcrpc\b/i, 'https://www.indiacode.nic.in/handle/123456789/1611'],
  [/\bindian\s+evidence|\biea\b/i, 'https://www.indiacode.nic.in/handle/123456789/2188'],
  [/\bconstitution\b|\barticle\s+\d+/i, 'https://legislative.gov.in/constitution-of-india/'],
  [/\bpocso\b|protection\s+of\s+children/i, 'https://www.indiacode.nic.in/handle/123456789/2079'],
  [/sc\/?st|atrocities/i, 'https://www.indiacode.nic.in/handle/123456789/1522'],
  [/\bndps\b|narcotic\s+drugs/i, 'https://www.indiacode.nic.in/handle/123456789/1792'],
  [/juvenile\s+justice|\bjj\s*act\b/i, 'https://www.indiacode.nic.in/handle/123456789/2148'],
  [/\bpmla\b|money\s+laundering/i, 'https://www.indiacode.nic.in/handle/123456789/2036'],
  [/\barms\s+act\b/i, 'https://www.indiacode.nic.in/handle/123456789/1513'],
  [/motor\s+vehicle|\bmva\b/i, 'https://www.indiacode.nic.in/handle/123456789/1798'],
  [/code\s+of\s+civil\s+procedure|\bcpc\b/i, 'https://www.indiacode.nic.in/handle/123456789/2191'],
  [/\bcontract\s+act\b/i, 'https://www.indiacode.nic.in/handle/123456789/2182'],
  [/specific\s+relief|\bsra\b/i, 'https://www.indiacode.nic.in/handle/123456789/1601'],
  [/lokpal/i, 'https://www.indiacode.nic.in/handle/123456789/2130'],
  [/arbitration/i, 'https://www.indiacode.nic.in/handle/123456789/1978'],
  [/mediation\s+act/i, 'https://www.indiacode.nic.in/handle/123456789/2157'],
  [/legal\s+services\s+authorities|\blsa\b|\blok\s+adalat/i, 'https://www.indiacode.nic.in/handle/123456789/1908'],
  [/hindu\s+marriage|\bhma\b/i, 'https://www.indiacode.nic.in/handle/123456789/1592'],
  [/hindu\s+succession|\bhsa\b/i, 'https://www.indiacode.nic.in/handle/123456789/1630'],
  [/special\s+marriage/i, 'https://www.indiacode.nic.in/handle/123456789/1387'],
  [/transfer\s+of\s+property|\btpa\b/i, 'https://www.indiacode.nic.in/handle/123456789/2338'],
  [/real\s+estate\s*\(regulation|\brera\b/i, 'https://www.indiacode.nic.in/handle/123456789/2159'],
  [/code\s+on\s+wages/i, 'https://www.indiacode.nic.in/handle/123456789/13631'],
  [/industrial\s+relations\s+code|\bir\s+code\b/i, 'https://www.indiacode.nic.in/handle/123456789/15982'],
  [/sexual\s+harassment|\bposh\b/i, 'https://www.indiacode.nic.in/handle/123456789/2104'],
  [/\bpatents?\s+act\b/i, 'https://www.indiacode.nic.in/handle/123456789/1392'],
  [/\btrade\s*marks?\s+act\b/i, 'https://www.indiacode.nic.in/handle/123456789/1993'],
  [/\bcopyright\s+act\b/i, 'https://www.indiacode.nic.in/handle/123456789/1363'],
  [/income[- ]tax\s+act/i, 'https://www.indiacode.nic.in/handle/123456789/2435'],
  [/\bcgst\b|\bigst\b|goods\s+and\s+services\s+tax/i, 'https://www.indiacode.nic.in/handle/123456789/15689'],
  [/insolvency|\bibc\b/i, 'https://ibbi.gov.in/legal-framework/act'],
  [/\bsarfaesi\b|securitisation/i, 'https://www.indiacode.nic.in/handle/123456789/2006'],
  [/negotiable\s+instruments|\bni\s+act\b/i, 'https://www.indiacode.nic.in/handle/123456789/2134'],
  [/digital\s+personal\s+data|\bdpdp\b/i, 'https://www.meity.gov.in/content/digital-personal-data-protection-act-2023'],
  [/information\s+technology|\bit\s+act\b/i, 'https://www.indiacode.nic.in/handle/123456789/1999'],
  [/contempt\s+of\s+courts/i, 'https://www.indiacode.nic.in/handle/123456789/1628'],
  [/cinematograph/i, 'https://www.indiacode.nic.in/handle/123456789/1553'],
  [/mental\s+healthcare/i, 'https://www.indiacode.nic.in/handle/123456789/2249'],
  [/medical\s+termination|\bmtp\b/i, 'https://www.indiacode.nic.in/bitstream/123456789/6832/1/mtp-act-1971.pdf'],
];

const GENERIC_ROOT_PATH_RE = /^\/(?:judgments\/?)?$/;

const TRUSTED_OFFICIAL_HOSTS = [
  'mha.gov.in',
  'indiacode.nic.in',
  'indiankanoon.org',
  'legislative.gov.in',
  'ibbi.gov.in',
  'meity.gov.in',
  'labour.gov.in',
  'legal.un.org',
  'un.org',
  'icj-cij.org',
];

const resolveByIdentity = (identity: string): string | null => {
  for (const [pattern, url] of OFFICIAL_ACT_PATTERNS) {
    if (pattern.test(identity)) return url;
  }
  return null;
};

const isVerifiedSource = (source: SourceChunk): boolean => {
  const status = source.quote_status?.trim().toLowerCase();
  return source.verified === true && !!status && VERIFIED_QUOTE_STATUSES.has(status);
};

const getVerifiedText = (source: SourceChunk): string | null => {
  if (!isVerifiedSource(source)) return null;
  const text = source.exact_text ?? source.quote ?? source.content;
  return typeof text === 'string' && text.trim() ? text.trim() : null;
};

const formatDocName = (name?: string) => {
  if (!name) return 'Legal source';
  if (name.includes('::')) {
    const parts = name.split('::');
    return `Case Document: ${parts[parts.length - 1]}`;
  }
  return name;
};

const formatSection = (section?: string, subsection?: string | null): string => {
  if (!section) return subsection ? `(${subsection})` : '';
  const cleanSection = section.trim().replace(/^section\s+/i, '');
  return subsection ? `${cleanSection}(${subsection})` : cleanSection;
};

const formatActName = (source: SourceChunk): string =>
  source.act?.trim() || source.code?.trim() || formatDocName(source.document_name);

const formatSectionLabel = (source: SourceChunk): string =>
  formatSection(source.section, source.subsection) || 'General';

const formatQuoteStatus = (source: SourceChunk): string => {
  if (isVerifiedSource(source)) return 'Verified';
  if (source.quote_status?.trim().toLowerCase() === 'not_found') return 'Unavailable';
  return 'Not verified';
};

const getSourceText = (source: SourceChunk): string | null => {
  const text = source.exact_text ?? source.quote ?? source.content;
  return typeof text === 'string' && text.trim() ? text.trim() : null;
};

const getConciseExplanation = (source: SourceChunk): string | null => {
  const explanation = (source.explanation || source.quote || source.content)?.trim().replace(/\s+/g, ' ');
  if (!explanation) return null;
  return explanation.length > 260 ? `${explanation.slice(0, 257)}...` : explanation;
};

const getOfficialActUrl = (source: SourceChunk): string | null => {
  const identity = [source.act, source.code, source.document_name].filter(Boolean).join(' ').toLowerCase();
  const suppliedUrl = source.source_url?.trim();
  if (suppliedUrl) {
    try {
      const parsed = new URL(suppliedUrl);
      const hostname = parsed.hostname.toLowerCase();
      const isOfficialHost = TRUSTED_OFFICIAL_HOSTS.some(
        (h) => hostname === h || hostname.endsWith(`.${h}`)
      );
      const isGenericRoot = GENERIC_ROOT_PATH_RE.test(parsed.pathname);
      if (parsed.protocol === 'https:' && isOfficialHost && !isGenericRoot) {
        return parsed.toString();
      }
    } catch {
      // No safe official URL was supplied.
    }
  }

  return resolveByIdentity(identity) ?? OFFICIAL_ACT_URLS.bns;
};

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const isUser = message.role === 'user';

  // Compute effective sources from message.sources or fallback to structured_content.applicable_laws
  const effectiveSources: SourceChunk[] = useMemo(() => {
    if (message.sources && message.sources.length > 0) {
      return message.sources;
    }
    const laws = message.structured_content?.applicable_laws;
    if (Array.isArray(laws) && laws.length > 0) {
      return laws.map((law) => {
        const actClean = [law.act, law.code].filter(Boolean).join(' ').toLowerCase();
        const sourceUrl = resolveByIdentity(actClean) ?? OFFICIAL_ACT_URLS.bns;
        return {
          content: law.explanation || `Statutory provision under ${law.act || law.code} Section ${law.section}.`,
          document_name: law.act || law.code || 'Indian Statute',
          act: law.act || law.code || 'Indian Statute',
          code: law.code || law.act || 'Statute',
          section: law.section || '',
          subsection: law.subsection || null,
          exact_text: law.exact_text || law.quote || null,
          quote: law.quote || '',
          explanation: law.explanation || null,
          verified: law.verified === true,
          source_url: law.source_url || sourceUrl,
          quote_status: law.quote_status || (law.verified ? 'backend_verified' : 'statutory_reference'),
        };
      });
    }
    return [];
  }, [message.sources, message.structured_content]);

  const sourceGroups = useMemo(() => {
    const groups = new Map<string, { source: SourceChunk; index: number }[]>();
    effectiveSources.forEach((source, index) => {
      const act = formatActName(source);
      const group = groups.get(act) ?? [];
      group.push({ source, index });
      groups.set(act, group);
    });
    return Array.from(groups, ([act, sources]) => ({ act, sources }));
  }, [effectiveSources]);

  const [animatedContent, setAnimatedContent] = useState(isUser ? '' : message.content);

  useEffect(() => {
    if (isUser) {
      return;
    }

    // Only type out recent messages (created within the last 15s) to avoid lag on reload
    const isRecent = message.created_at ? (Date.now() - new Date(message.created_at).getTime()) < 15000 : false;
    if (!isRecent) {
      setAnimatedContent(message.content);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      index += 20;
      if (index >= message.content.length) {
        setAnimatedContent(message.content);
        clearInterval(interval);
      } else {
        setAnimatedContent(message.content.substring(0, index));
      }
    }, 10);

    return () => clearInterval(interval);
  }, [message.content, isUser, message.created_at]);

  const displayedContent = isUser ? message.content : animatedContent;
  const cleanContent = displayedContent.replace(/\|\n\n\|/g, '|\n|');
  const htmlContent = marked.parse(cleanContent) as string;
  const formattedMessageTime = message.created_at
    ? formatMessageTime(message.created_at)
    : null;

  return (
    <div className={`message-bubble flex w-full mb-4 sm:mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`message-bubble__row flex max-w-[96%] sm:max-w-[90%] md:max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'} gap-2 sm:gap-3.5`}>
        {/* Avatar */}
        <div
          className={`message-bubble__avatar shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center mt-1 border ${
            isUser
              ? 'bg-[#1e1e1e] border-[#333333] text-white shadow-sm'
              : 'bg-[#111111] border-[#262626] text-amber-200/90 shadow-sm'
          }`}
        >
          {isUser ? <User size={13} className="sm:w-[15px] sm:h-[15px]" /> : <Scale size={13} className="sm:w-[15px] sm:h-[15px]" />}
        </div>

        {/* Bubble */}
        <div className={`message-bubble__content flex flex-col ${isUser ? 'items-end' : 'items-start'} min-w-0 w-full`}>
          <div
            className={`message-bubble__bubble px-3.5 py-3 sm:px-5 sm:py-4 rounded-2xl shadow-sm text-xs sm:text-sm leading-relaxed break-words [overflow-wrap:anywhere] ${
              isUser
                ? 'bg-[#1c1c1c] text-[#f2f2f2] border border-[#2e2e2e] rounded-tr-none'
                : 'bg-[#121214] text-[#e0e0e0] border border-[#222226] rounded-tl-none'
            }`}
          >
            <div
              className={`prose prose-sm max-w-none ${
                isUser
                  ? 'prose-invert text-[#f0f0f0]'
                  : 'prose-invert text-[#e0e0e0] prose-headings:text-amber-100/90 prose-a:text-sky-400 hover:prose-a:underline'
              }`}
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          </div>

          {/* ChatGPT-style Interactive Sources Accordion for AI Messages */}
          {!isUser && effectiveSources.length > 0 && (
            <div className="message-sources mt-3 w-full border-t border-white/[0.08] pt-2.5">
              <button
                type="button"
                aria-expanded={sourcesOpen}
                onClick={() => setSourcesOpen(!sourcesOpen)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-neutral-300 hover:text-white transition-all cursor-pointer shadow-sm group select-none"
              >
                <BookOpen size={13} className="text-amber-300 group-hover:scale-110 transition-transform" />
                <span>Statutory references ({effectiveSources.length} across {sourceGroups.length} Acts)</span>
                <ChevronDown
                  size={13}
                  className={`text-neutral-400 transition-transform duration-200 ${sourcesOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {sourcesOpen && (
                <div className="message-sources__list mt-3 w-full flex flex-col gap-3 animate-fade-in">
                  {sourceGroups.map(({ act, sources }) => (
                    <section key={act} className="rounded-lg border border-white/10 bg-[#101012] p-3">
                      <h4 className="mb-2 text-[10px] font-bold uppercase tracking-wider text-amber-200">{act}</h4>
                      <div className="flex flex-col divide-y divide-white/5">
                        {sources.map(({ source, index }) => {
                          const verified = isVerifiedSource(source);
                          const officialUrl = getOfficialActUrl(source);
                          const explanation = getConciseExplanation(source);
                          const sourceText = getVerifiedText(source) ?? getSourceText(source);
                          const sectionLabel = formatSectionLabel(source);
                          const referenceLabel = /^(?:first|second) schedule\b/i.test(sectionLabel)
                            ? sectionLabel
                            : `Section ${sectionLabel}`;

                          return (
                            <details key={`${source.code}-${sectionLabel}-${index}`} className="group py-1.5">
                              <summary className="flex cursor-pointer list-none items-center gap-2 text-xs text-neutral-200 hover:text-white">
                                <FileText size={13} className="shrink-0 text-amber-300" />
                                <span className="min-w-0 flex-1">{referenceLabel}</span>
                                <span className={`shrink-0 text-[9px] ${verified ? 'text-emerald-300' : 'text-neutral-500'}`}>
                                  {verified ? 'Text matched' : 'Reference'}
                                </span>
                              </summary>
                              <div className="ml-5 mt-2 space-y-2 border-l border-white/10 pl-3">
                                {verified && (
                                  <p className="text-[10px] leading-relaxed text-neutral-500">
                                    Source text matched; this alone does not verify application to the facts.
                                  </p>
                                )}
                                {explanation && <p className="text-[11px] leading-relaxed text-neutral-300">{explanation}</p>}
                                {sourceText && (
                                  <details className="text-[10px] text-neutral-400">
                                    <summary className="cursor-pointer">{verified ? 'Show statutory text' : 'Show excerpt'}</summary>
                                    <div className="mt-1 max-h-40 overflow-y-auto whitespace-pre-wrap rounded bg-black/30 p-2 font-mono leading-relaxed text-neutral-300">
                                      {sourceText}
                                    </div>
                                  </details>
                                )}
                                <div className="flex items-center justify-between gap-3 text-[10px]">
                                  {officialUrl ? (
                                    <a href={officialUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300">
                                      Official statute text <ExternalLink size={10} />
                                    </a>
                                  ) : <span className="text-neutral-500">Statute reference</span>}
                                  <span className="text-neutral-600">Ref #{index + 1}</span>
                                </div>
                              </div>
                            </details>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Message metadata */}
          {(formattedMessageTime || (!isUser && message.processing_time_seconds !== undefined)) && (
            <div className="message-bubble__metadata flex flex-wrap gap-x-4 gap-y-1 mt-2 ml-1 text-[11px] text-neutral-500 font-medium">
              {!isUser && message.processing_time_seconds !== undefined && message.processing_time_seconds !== null && (
                <span className="flex items-center gap-1.5">
                  <Clock size={11} /> {message.processing_time_seconds.toFixed(2)}s processing
                </span>
              )}
              {formattedMessageTime && (
                <span className="flex items-center gap-1.5">
                  <CalendarClock size={11} /> {isUser ? 'Prompt' : 'Sent'} {formattedMessageTime}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
