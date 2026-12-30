import { CredentialsDialog } from '../components/CredentialsDialog.jsx';
import { LoginForm } from '../components/LoginForm.jsx';
import { OwnerPhoto } from '../components/OwnerPhoto.jsx';
import { PendingReviews } from '../components/PendingReviews.jsx';
import { StarRating } from '../components/StarRating.jsx';
import { api } from '../lib/api.js';
import { socialLink, whatsappLink } from '../lib/format.js';
import { inputClass, labelClass } from '../lib/styles.js';
import { OwnerDashboard } from './OwnerDashboard.jsx';
import {
  BadgeCheckIcon,
  InstagramIcon,
  LockIcon,
  MapPinIcon,
  MessageCircleIcon,
  StarIcon,
  XIcon,
  YoutubeIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';

export function ProfilePage(props) {
  let { state, showToast, reload } = props,
    [review, setReview] = useState({
      name: '',
      rating: 5,
      product: 'Dukaan / General',
      text: '',
    }),
    [sendingReview, setSendingReview] = useState(false),
    [reviewSent, setReviewSent] = useState(false),
    [credentialsOpen, setCredentialsOpen] = useState(false),
    [approvalOpen, setApprovalOpen] = useState(false),
    sendReview = async () => {
      if (!review.name.trim() || !review.text.trim()) {
        showToast('Naam aur review zaroor likho');
        return;
      }
      setSendingReview(true);
      try {
        (await api.submitReview(review),
          setReviewSent(true),
          setReview({
            name: '',
            rating: 5,
            product: 'Dukaan / General',
            text: '',
          }),
          showToast('Review approval ke liye bhej diya ⭐'),
          reload());
      } catch {
        showToast('Review nahi gaya, phir try karo');
      }
      setSendingReview(false);
    },
    loggedIn = state.isOwner,
    openBell = () => props.openBell(),
    closeApproval = () => setApprovalOpen(false);

  useEffect(() => {
    if (!approvalOpen || !loggedIn) return;
    api
      .listPendingReviews()
      .then(props.setPending)
      .catch(() => showToast('Pending reviews load nahi hue — Band karke phir kholo'));
  }, [approvalOpen, loggedIn]);

  return (
    <>
      <button
        type="button"
        onClick={openBell}
        className="mt-4 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-[18px] bg-[#222] px-3 py-3.5 text-[15px] font-extrabold text-white shadow-lg active:scale-[.98]"
      >
        🔔 Notifications Dekho (Login)
      </button>
      <h1 className="mt-5 text-[34px] font-extrabold leading-none text-black">Profile</h1>
      <button
        type="button"
        onClick={openBell}
        className="mt-4 flex min-h-[58px] w-full flex-wrap items-center justify-center gap-2 rounded-[18px] bg-red-700 px-3 py-3 text-[14.5px] font-extrabold text-white shadow-lg active:scale-[.98]"
      >
        <span>🔔 Notifications Dekho (Login)</span>
        <span className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[12px] font-extrabold text-green-700">
          <span className="h-3.5 w-3.5 rounded-full bg-green-500" /> {state.pendingReviewCount}
        </span>
        <span className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[12px] font-extrabold text-red-700">
          <span className="h-3.5 w-3.5 rounded-full bg-red-500" /> {state.repairCount}
        </span>
      </button>
      <section className="relative mt-4 overflow-hidden rounded-[24px] border-t-4 border-red-700 bg-[#14181f] px-4 py-6 text-center text-white shadow-xl">
        <div className="mx-auto w-max">
          <OwnerPhoto
            photoKey={state.settings.ownerPhotoKey}
            ownerName={state.settings.ownerName}
            size={112}
          />
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5 text-[26px] font-extrabold">
          {state.settings.ownerName} <BadgeCheckIcon className="h-6 w-6 text-white" />
        </div>
        <div className="text-[16px] font-extrabold text-orange-500 [overflow-wrap:anywhere]">
          {state.settings.shopName}
        </div>
        <p className="mx-auto mt-2.5 max-w-[320px] text-[13px] font-medium leading-relaxed text-slate-300 [overflow-wrap:anywhere]">
          {state.settings.about}
        </p>
        <div className="mt-3 flex items-center justify-center gap-1 text-[13px] font-bold">
          <MapPinIcon className="h-4 w-4" /> {state.settings.location}
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {state.settings.instagramUrl ? (
            <a
              href={socialLink(state.settings.instagramUrl, 'instagram')}
              target="_blank"
              rel="noopener"
              aria-label="Owner ki Instagram profile kholo"
              className="flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[12.5px] font-extrabold text-white active:scale-95"
              style={{
                background: 'linear-gradient(90deg,#f97316,#db2777,#7c3aed)',
              }}
            >
              <InstagramIcon className="h-4 w-4" />
              {' Instagram'}
            </a>
          ) : (
            <button
              onClick={() => showToast('Owner ne abhi Instagram link nahi dala hai 📸')}
              className="flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[12.5px] font-extrabold text-white active:scale-95"
              style={{
                background: 'linear-gradient(90deg,#f97316,#db2777,#7c3aed)',
              }}
            >
              <InstagramIcon className="h-4 w-4" />
              {' Instagram'}
            </button>
          )}
          {state.settings.youtubeUrl ? (
            <a
              href={socialLink(state.settings.youtubeUrl, 'youtube')}
              target="_blank"
              rel="noopener"
              aria-label="Owner ka YouTube channel kholo"
              className="flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2.5 text-[12.5px] font-extrabold text-white active:scale-95"
            >
              <YoutubeIcon className="h-4 w-4" />
              {' YouTube'}
            </a>
          ) : (
            <button
              onClick={() => showToast('Owner ne abhi YouTube link nahi dala hai ▶️')}
              className="flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2.5 text-[12.5px] font-extrabold text-white active:scale-95"
            >
              <YoutubeIcon className="h-4 w-4" />
              {' YouTube'}
            </button>
          )}
          <a
            href={whatsappLink(
              state.settings.phone,
              `Namaste ${state.settings.shopName}, mujhe mobile ke baare me jankari chahiye.`,
            )}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-1.5 rounded-full bg-green-600 px-4 py-2.5 text-[12.5px] font-extrabold text-white active:scale-95"
          >
            <MessageCircleIcon className="h-4 w-4" />
            {' WhatsApp'}
          </a>
        </div>
      </section>
      <h2 className="mt-6 text-[20px] font-extrabold leading-tight text-black">
        {'Owner Login - Products & Shop'}
      </h2>
      <section
        id="profile-login"
        className="relative mt-3 overflow-hidden rounded-[26px] text-white shadow-xl"
        style={{
          background: 'linear-gradient(165deg,#2e1065 0%,#5b21b6 55%,#7c3aed 100%)',
        }}
      >
        <div className="pointer-events-none absolute -top-10 left-1/2 h-20 w-36 -translate-x-1/2 rounded-b-full bg-violet-400/50" />
        {!loggedIn ? (
          <div className="relative px-5 pb-8 pt-8 text-center">
            <span
              className="mx-auto grid h-[72px] w-[72px] place-items-center rounded-[20px] shadow-lg"
              style={{
                background: 'linear-gradient(150deg,#c4b5fd,#8b5cf6)',
              }}
            >
              <LockIcon className="h-9 w-9 text-white" />
            </span>
            <h3 className="mt-4 text-[clamp(29px,8.6vw,37px)] font-extrabold leading-tight tracking-tight">
              Login to Continue
            </h3>
            <p className="mt-2 text-[15px] font-semibold text-violet-200">Access your account</p>
            <div className="mt-6">
              <LoginForm onLoggedIn={props.onDashboardLogin} onDark button="gradient" />
            </div>
            <button
              type="button"
              onClick={() => setCredentialsOpen(true)}
              className="mt-3 min-h-[58px] w-full whitespace-normal rounded-full bg-violet-950/30 px-5 py-3.5 text-[15px] font-extrabold leading-snug text-white ring-1 ring-white/50 active:scale-[.98]"
            >
              Username / Password Change
            </button>
          </div>
        ) : !props.dashboardOpen ? (
          <div className="relative px-5 pb-8 pt-8 text-center">
            <span
              className="mx-auto grid h-[72px] w-[72px] place-items-center rounded-[20px] text-[34px] shadow-lg"
              style={{
                background: 'linear-gradient(150deg,#c4b5fd,#8b5cf6)',
              }}
            >
              ✓
            </span>
            <h3 className="mt-4 text-[clamp(26px,7.6vw,34px)] font-extrabold leading-tight tracking-tight">
              Login ho gaya hai ✅
            </h3>
            <p className="mt-2 text-[14px] font-semibold leading-relaxed text-violet-200">
              Neeche dabate hi Dashboard khul jayega, dobara Login nahi karna padega.
            </p>
            <button
              type="button"
              onClick={props.reopenDashboard}
              className="mt-6 min-h-[62px] w-full rounded-full py-4 text-[17px] font-extrabold text-white shadow-lg active:scale-[.98]"
              style={{
                background: 'linear-gradient(90deg,#2563eb,#9333ea,#db2777)',
              }}
            >
              Owner Dashboard Kholo
            </button>
            <button
              type="button"
              onClick={() => setCredentialsOpen(true)}
              className="mt-3 min-h-[58px] w-full whitespace-normal rounded-full bg-violet-950/30 px-5 py-3.5 text-[15px] font-extrabold leading-snug text-white ring-1 ring-white/50 active:scale-[.98]"
            >
              Username / Password Change
            </button>
          </div>
        ) : (
          <>
            <div className="relative p-5 text-center">
              <h3 className="text-[26px] font-extrabold">Owner Dashboard</h3>
              <p className="mt-1 text-[12.5px] font-semibold text-violet-200">
                Login ho gaya ✅ — Banner, Mobile, Rate, Naam, Logo, Number, Offer aur Chatbot, sab yahin se
                badlo. Repair Notifications Bell se aur Reviews neeche wale alag panel se khulenge.
              </p>
              <button
                type="button"
                onClick={props.closeDashboard}
                className="mt-4 min-h-[50px] w-full rounded-full bg-violet-950/40 py-3 text-[14px] font-extrabold text-white ring-1 ring-white/40 active:scale-[.98]"
              >
                Dashboard Band Karo
              </button>
              <button
                type="button"
                onClick={() => setCredentialsOpen(true)}
                className="mt-3 min-h-[50px] w-full whitespace-normal rounded-full bg-violet-950/30 px-5 py-3 text-[14px] font-extrabold leading-snug text-white ring-1 ring-white/50 active:scale-[.98]"
              >
                Username / Password Change
              </button>
            </div>
            <div className="relative bg-white p-4 text-left text-[var(--ink)]">
              <OwnerDashboard state={state} showToast={showToast} reload={reload} />
            </div>
          </>
        )}
      </section>
      {credentialsOpen && (
        <CredentialsDialog
          state={state}
          showToast={showToast}
          reload={reload}
          close={() => setCredentialsOpen(false)}
        />
      )}
      <section className="mt-5 rounded-[24px] border border-rose-100 bg-white p-4 shadow-[0_10px_30px_rgba(10,31,68,.07)]">
        <h2 className="text-[22px] font-extrabold text-black">Customer Reviews</h2>
        <p className="mt-0.5 text-[12.5px] font-semibold text-[var(--muted)]">
          Sirf Owner-approved reviews sabko dikhenge.
        </p>
        <div className="mt-3 rounded-2xl bg-rose-50/80 p-3.5">
          <h3 className="text-[16px] font-extrabold text-[var(--navy)]">Apna Review Dein</h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass}>Naam</label>
              <input
                value={review.name}
                onChange={(T) =>
                  setReview({
                    ...review,
                    name: T.target.value,
                  })
                }
                placeholder="Apna naam likhen"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Star Rating</label>
              <StarRating
                value={review.rating}
                onPick={(T) =>
                  setReview({
                    ...review,
                    rating: T,
                  })
                }
              />
              <div className="mt-1 text-[12.5px] font-extrabold text-red-700">
                {'Aapne '}
                {review.rating}
                {' / 5 Star diye'}
              </div>
            </div>
            <div>
              <label className={labelClass}>Review</label>
              <textarea
                value={review.text}
                onChange={(T) =>
                  setReview({
                    ...review,
                    text: T.target.value,
                  })
                }
                rows={3}
                placeholder="Apna experience likhen..."
                className={inputClass}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => void sendReview()}
            disabled={sendingReview}
            className="mt-4 min-h-[54px] w-full rounded-2xl bg-red-700 py-3.5 text-[15px] font-extrabold text-white shadow-lg active:scale-[.98] disabled:opacity-60"
          >
            {sendingReview ? 'Bhej rahe hain…' : 'Review Submit Karo'}
          </button>
          <button
            type="button"
            onClick={() => setApprovalOpen(true)}
            className="mt-3 min-h-[54px] w-full rounded-2xl border-2 border-red-700 bg-white py-3.5 text-[14.5px] font-extrabold text-red-700 active:scale-[.98]"
          >
            🔐 Owner Reviews Approve Karein
          </button>
          {reviewSent && (
            <p className="pop mt-3 rounded-xl bg-green-50 px-3 py-2.5 text-center text-[12px] font-bold text-green-700">
              Review owner ke approval ke liye pahunch gaya. Approve hote hi yahan dikhega ⭐
            </p>
          )}
          {approvalOpen && (
            <div className="pop mt-4 rounded-[22px] border-[3px] border-red-700 bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="min-w-0 text-[19px] font-extrabold leading-tight text-black">
                  Owner Review Approval
                </h3>
                <button
                  type="button"
                  onClick={closeApproval}
                  className="flex shrink-0 items-center gap-0.5 pt-0.5 text-[13.5px] font-extrabold text-red-700 active:scale-95"
                >
                  {'Band Karein '}
                  <XIcon className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 text-[12.5px] font-semibold text-[#6b5d5d]">
                Yaha sirf Reviews hi aayenge - aur kuch nahi.
              </p>
              {!loggedIn ? (
                <>
                  <p className="mt-3 rounded-2xl bg-rose-50 px-4 py-3.5 text-[14px] font-medium leading-relaxed text-black">
                    Pending reviews dekhne ke liye pehle Owner Login karo. Bina login ke koi approve / reject
                    nahi kar sakta.
                  </p>
                  <div className="mt-4">
                    <LoginForm onLoggedIn={reload} />
                  </div>
                  <button
                    type="button"
                    onClick={closeApproval}
                    className="mt-3 min-h-[60px] w-full rounded-2xl border-2 border-black bg-white px-3 py-4 text-[16px] font-extrabold text-black active:scale-[.98]"
                  >
                    Band Karein ✕
                  </button>
                </>
              ) : (
                <>
                  <p className="mt-2 text-[12.5px] font-bold text-[var(--muted)]">
                    {props.pending.length > 0
                      ? `🟢 ${props.pending.length} review approval ke liye pending hai`
                      : 'Koi review pending nahi hai'}
                  </p>
                  <PendingReviews
                    pending={props.pending}
                    setPending={props.setPending}
                    showToast={showToast}
                    reload={reload}
                  />
                  <button
                    type="button"
                    onClick={closeApproval}
                    className="mt-4 min-h-[56px] w-full rounded-2xl border-2 border-black bg-white px-3 py-3.5 text-[15px] font-extrabold text-black active:scale-[.98]"
                  >
                    Band Karein ✕
                  </button>
                </>
              )}
            </div>
          )}
        </div>
        <h3 className="mt-5 text-[18px] font-extrabold text-black">Approved Reviews</h3>
        {state.approvedReviews.length === 0 && (
          <p className="mt-2 text-[12.5px] font-semibold text-[var(--muted)]">
            Abhi koi approved review nahi hai — pehla review aap do!
          </p>
        )}
        <div className="mt-2 space-y-2">
          {state.approvedReviews.map((T) => (
            <div key={T.id} className="rounded-xl border border-[var(--line)] p-3">
              <div className="text-[11px] font-extrabold text-[var(--blue)]">
                {'Product: '}
                {T.product}
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-[13.5px] font-extrabold text-[var(--navy)] [overflow-wrap:anywhere]">
                  {T.name}
                </span>
                <span className="flex">
                  {[1, 2, 3, 4, 5].map((Gn) => (
                    <StarIcon
                      key={Gn}
                      className={`h-3.5 w-3.5 ${Gn <= T.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                    />
                  ))}
                </span>
              </div>
              <p className="mt-1 text-[12.5px] font-medium text-[var(--muted)] [overflow-wrap:anywhere]">
                {T.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
