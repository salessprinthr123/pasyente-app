import { useState } from 'react';
import { integrations } from '@/data';
import { Card, CardHeader, Badge, StatusBadge, SectionHeader, Button, StatCard, Modal, Input } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { Plug, CheckCircle2, AlertCircle, Plus, RefreshCw, Settings, Activity, Zap, Link2, Unlink } from 'lucide-react';

export function IntegrationsPage() {
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState<typeof integrations[0] | null>(null);

  const connected = integrations.filter((i) => i.status === 'Connected').length;
  const errors = integrations.filter((i) => i.status === 'Error').length;
  const disconnected = integrations.filter((i) => i.status === 'Disconnected').length;

  const statusIcons: Record<string, typeof CheckCircle2> = {
    Connected: CheckCircle2,
    Disconnected: Unlink,
    Error: AlertCircle,
  };
  const statusColors: Record<string, string> = {
    Connected: 'text-success-600 bg-success-50',
    Disconnected: 'text-neutral-500 bg-neutral-100',
    Error: 'text-error-600 bg-error-50',
  };

  return (
    <PageWrapper>
      <SectionHeader
        title="Integrations"
        subtitle="Connect X-ray, lab, EHR, and diagnostic systems via API"
        action={<Button onClick={() => setShowModal(true)}><Plus className="w-4 h-4" /> Add Integration</Button>}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Integrations" value={String(integrations.length)} icon={<Plug className="w-5 h-5" />} color="primary" />
        <StatCard label="Connected" value={String(connected)} icon={<CheckCircle2 className="w-5 h-5" />} color="success" />
        <StatCard label="Errors" value={String(errors)} icon={<AlertCircle className="w-5 h-5" />} color="error" />
        <StatCard label="Disconnected" value={String(disconnected)} icon={<Unlink className="w-5 h-5" />} color="warning" />
      </div>

      {/* Integration cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {integrations.map((int) => {
          const StatusIcon = statusIcons[int.status] || AlertCircle;
          const statusColor = statusColors[int.status] || '';
          return (
            <Card key={int.id} className="p-5 hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-neutral-100 flex items-center justify-center text-2xl">{int.logo}</div>
                  <div>
                    <p className="font-semibold text-neutral-900">{int.name}</p>
                    <Badge variant="neutral" size="xs">{int.type}</Badge>
                  </div>
                </div>
                <StatusBadge status={int.status} />
              </div>

              <p className="text-sm text-neutral-500 mb-4 leading-relaxed">{int.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-neutral-400 w-16">Endpoint</span>
                  <code className="text-[11px] text-neutral-600 bg-neutral-50 px-2 py-0.5 rounded font-mono truncate flex-1">{int.apiEndpoint}</code>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-neutral-400 w-16">Last Sync</span>
                  <span className="text-neutral-600">{int.lastSync}</span>
                </div>
              </div>

              <div className="flex gap-2">
                {int.status === 'Connected' && (
                  <>
                    <Button variant="outline" size="sm" className="flex-1">
                      <RefreshCw className="w-3.5 h-3.5" /> Sync Now
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setSelected(int)}>
                      <Settings className="w-3.5 h-3.5" />
                    </Button>
                  </>
                )}
                {int.status === 'Disconnected' && (
                  <Button size="sm" className="flex-1" onClick={() => setSelected(int)}>
                    <Link2 className="w-3.5 h-3.5" /> Connect
                  </Button>
                )}
                {int.status === 'Error' && (
                  <>
                    <Button variant="danger" size="sm" className="flex-1" onClick={() => setSelected(int)}>
                      <AlertCircle className="w-3.5 h-3.5" /> Fix Issue
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setSelected(int)}>
                      <Settings className="w-3.5 h-3.5" />
                    </Button>
                  </>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* API Activity Feed */}
      <Card className="mt-6">
        <CardHeader title="Recent API Activity" subtitle="Integration sync logs" />
        <div className="divide-y divide-neutral-50">
          {[
            { icon: CheckCircle2, msg: 'RadiLink X-Ray synced 3 new DICOM images', time: '5 min ago', color: 'text-success-600 bg-success-50' },
            { icon: CheckCircle2, msg: 'LabConnect Pro imported 12 lab results', time: '1 hour ago', color: 'text-success-600 bg-success-50' },
            { icon: CheckCircle2, msg: 'MediRecord EHR synced patient records (HL7 FHIR)', time: '2 hours ago', color: 'text-success-600 bg-success-50' },
            { icon: AlertCircle, msg: 'ImagingSuite MRI: Authentication failed — token expired', time: '3 hours ago', color: 'text-error-600 bg-error-50' },
            { icon: Unlink, msg: 'PharmaDirect: Connection lost — endpoint unreachable', time: '2 days ago', color: 'text-neutral-500 bg-neutral-100' },
          ].map((log, i) => {
            const Icon = log.icon;
            return (
              <div key={i} className="flex items-center gap-3 p-4">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${log.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-sm text-neutral-700 flex-1">{log.msg}</p>
                <span className="text-xs text-neutral-400">{log.time}</span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Integration Settings Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name || 'Integration'} size="md">
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-neutral-50">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl shadow-sm">{selected.logo}</div>
              <div>
                <p className="font-semibold text-neutral-900">{selected.name}</p>
                <p className="text-xs text-neutral-500">{selected.type} Integration</p>
              </div>
            </div>

            <Input label="API Endpoint" value={selected.apiEndpoint} />
            <Input label="API Key" type="password" placeholder="••••••••••••••••" />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Sync Interval (min)" placeholder="60" type="number" />
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">Auto-Sync</label>
                <select className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20">
                  <option>Enabled</option><option>Disabled</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              {selected.status === 'Disconnected' && (
                <Button className="flex-1" onClick={() => setSelected(null)}><Link2 className="w-4 h-4" /> Connect</Button>
              )}
              {selected.status === 'Connected' && (
                <>
                  <Button variant="outline" className="flex-1" onClick={() => setSelected(null)}><RefreshCw className="w-4 h-4" /> Sync Now</Button>
                  <Button variant="danger" onClick={() => setSelected(null)}><Unlink className="w-4 h-4" /> Disconnect</Button>
                </>
              )}
              {selected.status === 'Error' && (
                <Button className="flex-1" onClick={() => setSelected(null)}><Zap className="w-4 h-4" /> Retry Connection</Button>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Add Integration Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Add New Integration">
        <div className="space-y-4">
          <Input label="Integration Name" placeholder="e.g. NewLab Systems" />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">Type</label>
              <select className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20">
                <option>X-Ray</option><option>Lab</option><option>EHR</option><option>Imaging</option><option>Pharmacy</option>
              </select>
            </div>
            <Input label="API Endpoint URL" placeholder="https://api.example.com/v1" />
          </div>
          <Input label="API Key" type="password" placeholder="Enter your API key" />
          <Input label="Description" placeholder="Brief description of the integration" />
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={() => setShowModal(false)} className="flex-1"><Plug className="w-4 h-4" /> Add Integration</Button>
          </div>
        </div>
      </Modal>
    </PageWrapper>
  );
}
