import { useState } from 'react';
import { doctors, reviews, currentPatient } from '@/data';
import { Card, CardHeader, Avatar, Badge, StarRating, SectionHeader, Button, StatCard, Modal, EmptyState } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { Star, MessageSquare, ThumbsUp, PenSquare, CheckCircle2 } from 'lucide-react';

export function PatientFeedback() {
  const [showModal, setShowModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const myReviews = reviews.filter((r) => r.patientName === currentPatient.name);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowModal(false);
      setRating(0);
      setComment('');
    }, 2000);
  };

  return (
    <PageWrapper>
      <SectionHeader
        title="Give Feedback"
        subtitle="Rate and review your doctors based on your experience"
        action={<Button onClick={() => { setSelectedDoctor(null); setShowModal(true); }}><PenSquare className="w-4 h-4" /> Write a Review</Button>}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Reviews Given" value={String(myReviews.length)} icon={<MessageSquare className="w-5 h-5" />} color="primary" />
        <StatCard label="Avg. Rating Given" value={myReviews.length ? `${(myReviews.reduce((s, r) => s + r.rating, 0) / myReviews.length).toFixed(1)} ★` : '—'} icon={<Star className="w-5 h-5" />} color="accent" />
        <StatCard label="Total Helpful Votes" value={String(myReviews.reduce((s, r) => s + r.helpful, 0))} icon={<ThumbsUp className="w-5 h-5" />} color="success" />
        <StatCard label="Doctors Reviewed" value={String(new Set(myReviews.map((r) => r.doctorName)).size)} icon={<Star className="w-5 h-5" />} color="secondary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        {/* My reviews */}
        <div className="space-y-4">
          <Card>
            <CardHeader title="My Reviews" subtitle="Feedback you've submitted" />
            <div className="divide-y divide-neutral-50">
              {myReviews.length === 0 ? (
                <EmptyState icon={<MessageSquare className="w-6 h-6" />} title="No reviews yet" description="Share your experience to help other patients" />
              ) : (
                myReviews.map((r) => (
                  <div key={r.id} className="p-5 hover:bg-neutral-50 transition-colors">
                    <div className="flex items-start gap-4">
                      <Avatar src={r.patientAvatar} alt={r.patientName} size="md" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div>
                            <p className="font-semibold text-neutral-900">{r.doctorName}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <StarRating rating={r.rating} />
                              <span className="text-xs text-neutral-400">· {r.date}</span>
                            </div>
                          </div>
                          <Badge variant="info" size="xs">{r.clinicName}</Badge>
                        </div>
                        <p className="text-sm text-neutral-600 mt-3 leading-relaxed">{r.comment}</p>
                        <div className="flex items-center gap-3 mt-3 pt-3 border-t border-neutral-50">
                          <span className="flex items-center gap-1 text-xs text-neutral-400">
                            <ThumbsUp className="w-3 h-3" /> {r.helpful} found this helpful
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>

        {/* Doctors list */}
        <Card className="h-fit">
          <CardHeader title="Review a Doctor" subtitle="Select to leave feedback" />
          <div className="p-4 space-y-2">
            {doctors.map((doc) => (
              <button
                key={doc.id}
                onClick={() => { setSelectedDoctor(doc); setShowModal(true); }}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-50 transition-colors text-left group"
              >
                <Avatar src={doc.avatar} alt={doc.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-800 truncate">{doc.name}</p>
                  <p className="text-[10px] text-neutral-400">{doc.specialty} · {doc.rating} ★</p>
                </div>
                <PenSquare className="w-4 h-4 text-neutral-300 group-hover:text-secondary-600 transition-colors" />
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Review Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Write a Review">
        <div className="space-y-4">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-16 h-16 rounded-full bg-success-100 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8 text-success-600" />
              </div>
              <p className="text-lg font-semibold text-neutral-900">Review Submitted!</p>
              <p className="text-sm text-neutral-500 mt-1">Thank you for sharing your experience.</p>
            </div>
          ) : (
            <>
              {selectedDoctor && (
                <div className="flex items-center gap-4 p-4 rounded-xl bg-neutral-50">
                  <Avatar src={selectedDoctor.avatar} alt={selectedDoctor.name} size="md" />
                  <div>
                    <p className="font-semibold text-neutral-900">{selectedDoctor.name}</p>
                    <p className="text-sm text-secondary-600">{selectedDoctor.specialty}</p>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Your Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <button
                      key={i}
                      onClick={() => setRating(i)}
                      className="transition-transform hover:scale-110"
                    >
                      <svg
                        className={`w-8 h-8 ${i <= rating ? 'text-accent-400' : 'text-neutral-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </button>
                  ))}
                  {rating > 0 && <span className="text-sm text-neutral-500 ml-2">{rating} of 5 stars</span>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">Your Review</label>
                <textarea
                  rows={5}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience — was the doctor attentive, thorough, and professional?"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-secondary-500/20 focus:border-secondary-400 transition-all resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button variant="outline" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
                <Button onClick={handleSubmit} className="flex-1" disabled={rating === 0 || !comment.trim()}>
                  <CheckCircle2 className="w-4 h-4" /> Submit Review
                </Button>
              </div>
            </>
          )}
        </div>
      </Modal>
    </PageWrapper>
  );
}
