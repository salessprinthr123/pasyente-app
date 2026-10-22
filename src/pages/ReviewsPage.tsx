import { reviews, doctors } from '@/data';
import { Card, CardHeader, Avatar, Badge, StarRating, SectionHeader, StatCard, ProgressBar } from '@/components/ui';
import { PageWrapper } from '@/components/Layout';
import { Star, ThumbsUp, MessageSquare, TrendingUp, Users, Award } from 'lucide-react';

export function ReviewsPage() {
  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  const ratingCounts = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((r) => r.rating === stars).length,
  }));
  const maxCount = Math.max(...ratingCounts.map((r) => r.count));

  return (
    <PageWrapper>
      <SectionHeader title="Reviews & Ratings" subtitle="Patient feedback for doctors and clinics" />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Average Rating" value={`${avgRating} ★`} icon={<Star className="w-5 h-5" />} color="accent" />
        <StatCard label="Total Reviews" value={String(reviews.length)} icon={<MessageSquare className="w-5 h-5" />} trend="8 new" trendUp color="primary" />
        <StatCard label="Response Rate" value="94%" icon={<TrendingUp className="w-5 h-5" />} trend="3%" trendUp color="success" />
        <StatCard label="Would Recommend" value="89%" icon={<Award className="w-5 h-5" />} color="secondary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
        {/* Rating distribution */}
        <div className="space-y-6">
          <Card>
            <CardHeader title="Rating Breakdown" />
            <div className="p-5">
              <div className="text-center mb-5">
                <p className="text-4xl font-bold text-neutral-900">{avgRating}</p>
                <StarRating rating={Number(avgRating)} size="md" />
                <p className="text-xs text-neutral-400 mt-2">{reviews.length} reviews</p>
              </div>
              <div className="space-y-2.5">
                {ratingCounts.map((r) => (
                  <div key={r.stars} className="flex items-center gap-2">
                    <span className="text-xs text-neutral-500 w-3">{r.stars}</span>
                    <svg className="w-3.5 h-3.5 text-accent-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    <div className="flex-1"><ProgressBar value={r.count} max={maxCount} color="accent" /></div>
                    <span className="text-xs text-neutral-500 w-5 text-right">{r.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Doctor ratings */}
          <Card>
            <CardHeader title="Doctor Ratings" />
            <div className="p-4 space-y-3">
              {doctors.map((d) => (
                <div key={d.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-neutral-50 transition-colors">
                  <Avatar src={d.avatar} alt={d.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-800 truncate">{d.name}</p>
                    <p className="text-[10px] text-neutral-400">{d.specialty}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-bold text-neutral-900">{d.rating}</span>
                      <svg className="w-3 h-3 text-accent-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>
                    <p className="text-[10px] text-neutral-400">{d.reviewCount} reviews</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Reviews list */}
        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review.id} className="p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <Avatar src={review.patientAvatar} alt={review.patientName} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div>
                      <p className="font-semibold text-neutral-900">{review.patientName}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <StarRating rating={review.rating} />
                        <span className="text-xs text-neutral-400">· {review.date}</span>
                      </div>
                    </div>
                    <Badge variant="neutral" size="xs">{review.doctorName}</Badge>
                  </div>
                  <p className="text-sm text-neutral-600 mt-3 leading-relaxed">{review.comment}</p>
                  <div className="flex items-center gap-4 mt-4 pt-3 border-t border-neutral-50">
                    <button className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-primary-600 transition-colors">
                      <ThumbsUp className="w-3.5 h-3.5" /> Helpful ({review.helpful})
                    </button>
                    <span className="text-xs text-neutral-400">{review.clinicName}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
