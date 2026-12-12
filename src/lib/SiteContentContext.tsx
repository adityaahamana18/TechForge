import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  domainsData,
  impactMetrics,
  timelineMilestones,
  type DomainItem,
  type ImpactMetric,
  type TimelineMilestone,
} from '../data/clubData';
import {
  toDomainItem,
  toImpactMetric,
  toTimelineMilestone,
} from './contentAdapters';
import { supabase } from './supabase';

interface SiteContentValue {
  copy: (key: string, fallback: string) => string;
  domains: DomainItem[];
  metrics: ImpactMetric[];
  milestones: TimelineMilestone[];
  loadErrors: string[];
}

const SiteContentContext = createContext<SiteContentValue | null>(null);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [copyValues, setCopyValues] = useState<Record<string, string>>({});
  const [domains, setDomains] = useState(domainsData);
  const [metrics, setMetrics] = useState(impactMetrics);
  const [milestones, setMilestones] = useState(timelineMilestones);
  const [loadErrors, setLoadErrors] = useState<string[]>([]);

  useEffect(() => {
    if (!supabase) return;
    const client = supabase;
    let active = true;

    const loadContent = async () => {
      try {
        const [copyResult, domainsResult, metricsResult, milestonesResult] =
          await Promise.all([
            client.from('site_copy').select('key, value').eq('is_published', true),
            client.from('domains').select('*').eq('is_published', true).order('sort_order'),
            client.from('impact_metrics').select('*').eq('is_published', true).order('sort_order'),
            client
              .from('timeline_milestones')
              .select('*')
              .eq('is_published', true)
              .order('sort_order'),
          ]);

        if (!active) return;
        const errors: string[] = [];

        if (copyResult.error) errors.push(`site copy: ${copyResult.error.message}`);
        else {
          setCopyValues(
            Object.fromEntries(copyResult.data.map((item) => [item.key, item.value]))
          );
        }

        if (domainsResult.error) errors.push(`domains: ${domainsResult.error.message}`);
        else setDomains((domainsResult.data ?? []).map(toDomainItem));

        if (metricsResult.error) errors.push(`impact metrics: ${metricsResult.error.message}`);
        else setMetrics((metricsResult.data ?? []).map(toImpactMetric));

        if (milestonesResult.error) errors.push(`milestones: ${milestonesResult.error.message}`);
        else setMilestones((milestonesResult.data ?? []).map(toTimelineMilestone));

        setLoadErrors(errors);
      } catch (error) {
        if (!active) return;
        setLoadErrors([
          error instanceof Error
            ? `Unable to load public site content: ${error.message}`
            : 'Unable to load public site content.',
        ]);
      }
    };

    void loadContent();
    return () => {
      active = false;
    };
  }, []);

  const copy = useCallback(
    (key: string, fallback: string) => copyValues[key] ?? fallback,
    [copyValues]
  );
  const value = useMemo(
    () => ({ copy, domains, metrics, milestones, loadErrors }),
    [copy, domains, metrics, milestones, loadErrors]
  );

  return (
    <SiteContentContext.Provider value={value}>
      {loadErrors.length > 0 && (
        <div
          role="alert"
          className="fixed top-3 right-3 z-[120] max-w-lg rounded-xl border border-amber-400/30 bg-[#10141b]/95 px-4 py-3 text-xs text-amber-100 shadow-xl"
        >
          Some published site content could not be loaded. The available content is still shown.
          <ul className="mt-1 list-inside list-disc text-amber-200/80">
            {loadErrors.map((error) => <li key={error}>{error}</li>)}
          </ul>
        </div>
      )}
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent(): SiteContentValue {
  const context = useContext(SiteContentContext);
  if (!context) {
    throw new Error('useSiteContent must be used within SiteContentProvider.');
  }
  return context;
}
