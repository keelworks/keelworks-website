/*****************************************************************
 * Blog_new.jsx  –  KeelWorks “News & Insights” page
 *  ▸ Newsletter : opens PDF or newsletter page in a new tab
 *  ▸ Article    : paginated posts from blog.keelworks.org
 *  ▸ Videos     : linked YouTube video cards
 *****************************************************************/
import { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { newsLetters } from "./data";
import initialArticles from "./initialArticles.json"; // first 9 mapped items

const WP_BASE = "https://blog.keelworks.org/wp-json/wp/v2/posts?_embed";

const VIDEOS = [
  {
    title: "What Is Keelworks?",
    videoId: "QJkUZk8oeIs",
    url: "https://youtu.be/QJkUZk8oeIs?si=0-7RcXNx_n1bTEkx",
  },
  {
    title: "What Does Keelworks Do?",
    videoId: "Ye_C8EnRYdY",
    url: "https://youtu.be/Ye_C8EnRYdY?si=Xd2WA2vXiyPd6mgH",
  },
  {
    title: "How Are We Different?",
    videoId: "HAunsHSZ7Dg",
    url: "https://youtu.be/HAunsHSZ7Dg?si=2_J-9MM85h0kotlR",
  },
  {
    title: "Why Should We Care?",
    videoId: "nigswfFgzzI",
    url: "https://youtu.be/nigswfFgzzI?si=0IvfkhzHNP97QDpT",
  },
  {
    title: "What Was The Inspiration Behind Keelworks Foundation?",
    videoId: "n4RaJjD2rFQ",
    url: "https://youtu.be/n4RaJjD2rFQ?si=JPmn3fEkOQNekVTw",
  },
  {
    title: "Why I Started Keelworks",
    videoId: "Jsu5ixtCwnI",
    url: "https://youtu.be/Jsu5ixtCwnI?si=8_2Fz1_h5PzGp9D_",
  },
];

/* Inline SVG placeholder (3:2) to avoid visible alt text when images are missing/broken */
const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='100%25' height='100%25' fill='%23EEF2F7'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dominant-baseline='central' font-family='Arial' font-size='42' fill='%2390A3B1'%3EKeelWorks%3C/text%3E%3C/svg%3E";

export default function Blog_new() {
  const [activeFilter, setActiveFilter] = useState("Newsletters");
  const [activePage, setActivePage] = useState(1);
  const [activeVideo, setActiveVideo] = useState(null);
  const modalCloseRef = useRef(null);
  const modalTriggerRef = useRef(null);

  // Start with pre-fetched first page (already mapped: {title,date,image,link})
  const [articles, setArticles] = useState(initialArticles);

  const [refreshingA, setRefreshingA] = useState(true);

  const ITEMS_PER_PAGE = 9;

  // Fetch all WP posts in background and replace initial list
  useEffect(() => {
    (async () => {
      try {
        const PER_PAGE = 100;
        const first = await fetch(`${WP_BASE}&per_page=${PER_PAGE}&page=1`);
        if (!first.ok) throw new Error(first.statusText);

        const totalPages = parseInt(
          first.headers.get("X-WP-TotalPages") || "1",
          10
        );

        let all = await first.json();
        const rest = await Promise.all(
          Array.from({ length: totalPages - 1 }, (_, i) =>
            fetch(`${WP_BASE}&per_page=${PER_PAGE}&page=${i + 2}`).then((r) =>
              r.json()
            )
          )
        );
        rest.forEach((chunk) => (all = all.concat(chunk)));

        const mapped = all.map((p) => ({
          title: p.title.rendered.replace(/<[^>]+>/g, ""),
          date: new Date(p.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          image:
            p._embedded?.["wp:featuredmedia"]?.[0]?.source_url || FALLBACK_IMG,
          link: p.link,
        }));

        setArticles(mapped);
      } catch (err) {
        console.error("WordPress full-fetch error:", err);
      } finally {
        setRefreshingA(false);
      }
    })();
  }, []);

  // Build list & pagination
  const masterList = {
    Newsletters: newsLetters,
    Articles: articles,
    Videos: VIDEOS,
  }[activeFilter];

  const totalPages = Math.max(1, Math.ceil(masterList.length / ITEMS_PER_PAGE));

  const paginatedItems = masterList.slice(
    (activePage - 1) * ITEMS_PER_PAGE,
    activePage * ITEMS_PER_PAGE
  );

  // Reset to page 1 when switching tabs
  useEffect(() => setActivePage(1), [activeFilter]);

  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
        requestAnimationFrame(() => modalTriggerRef.current?.focus());
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    modalCloseRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeVideo]);

  const open = (url) => {
    if (!url) return;
    const destination = url.startsWith("/")
      ? `${window.location.origin}${url}`
      : url;
    window.open(destination, "_blank", "noopener,noreferrer");
  };

  const openVideoModal = (video, trigger) => {
    modalTriggerRef.current = trigger;
    setActiveVideo(video);
  };

  const closeVideoModal = () => {
    setActiveVideo(null);
    requestAnimationFrame(() => modalTriggerRef.current?.focus());
  };

  return (
    <div className="w-screen bg-white flex justify-center">
      <div className="w-screen max-w-[3000px] my-[5rem] md:mt-[8rem] flex justify-center">
        <div className="m-[1rem] md:mx-[2rem] [@media(min-width:1100px)]:mx-[8rem] w-screen flex flex-col items-center gap-12">
          {/* Header */}
          <header className="w-full md:w-[755px] flex flex-col items-center gap-5 px-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              News & Insights
            </h1>
            <p className="text-center text-sm md:text-lg">
              Discover stories, insights and media from the KeelWorks
              Foundation.
            </p>
          </header>

          {/* Tabs */}
          <nav className="w-full flex justify-center mb-6">
            {["Newsletters", "Articles", "Videos"].map((t) => (
              <button
                key={t}
                onClick={() => setActiveFilter(t)}
                className={`px-6 py-2 text-sm font-semibold rounded-md transition-all ${
                  activeFilter === t
                    ? "bg-[#077A85] text-white"
                    : "text-[#646464]"
                }`}
              >
                {t}
              </button>
            ))}
          </nav>

          {/* Body */}
          <section className="w-full px-4 md:px-8 lg:px-24 flex flex-col items-center space-y-6">
            <p className="text-gray-500 text-sm text-center">
              Showing {masterList.length} {activeFilter}
              {/* {masterList.length !== 1 && "s"} */}
              {activeFilter === "Articles" && refreshingA && (
                <span className="ml-2 text-xs text-orange-500">
                  (updating…)
                </span>
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 w-full max-w-[1170px]">
              {/* Newsletter / Article cards */}
              {activeFilter !== "Videos" &&
                paginatedItems.map((item, i) =>
                  item.skeleton ? (
                    <div
                      key={i}
                      className="h-[310px] bg-gray-100 animate-pulse rounded-lg"
                    />
                  ) : (
                    <article
                      key={i}
                      className="bg-white rounded-lg shadow-md overflow-hidden hover:cursor-pointer"
                      onClick={() =>
                        open(item.htmlLink ?? item.pdfFile ?? item.link)
                      }
                    >
                      {/* Fixed 3:2 area; swap to placeholder on error; clear alt to avoid visible text */}
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full aspect-[3/2] object-cover bg-gray-100"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMG;
                            e.currentTarget.alt = "";
                          }}
                        />
                      ) : (
                        <div className="w-full aspect-[3/2] bg-gray-100" />
                      )}

                      <div className="p-8 flex flex-col items-center gap-3">
                        <h3 className="text-lg font-semibold text-center">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-500">{item.date}</p>
                      </div>
                    </article>
                  )
                )}

              {/* Video cards */}
              {activeFilter === "Videos" && (
                paginatedItems.map((video) => (
                  <article
                    key={video.videoId}
                    data-video-id={video.videoId}
                    role="button"
                    tabIndex={0}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:cursor-pointer"
                    onClick={(event) => openVideoModal(video, event.currentTarget)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openVideoModal(video, event.currentTarget);
                      }
                    }}
                  >
                    <div className="relative w-full aspect-[3/2] bg-gray-100">
                      <img
                        src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                        alt={video.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/75 text-2xl text-white shadow-lg">
                          ▶
                        </span>
                      </div>
                    </div>
                    <div className="p-8 flex flex-col items-center">
                      <h3 className="text-lg font-semibold text-center">
                        {video.title}
                      </h3>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>

          {/* Pagination */}
          {totalPages > 1 && (
            <footer className="w-full p-4 flex flex-col items-center space-y-4">
              <div className="flex items-center rounded-lg border">
                <button
                  className="p-3 text-gray-500"
                  onClick={() => setActivePage((p) => Math.max(p - 1, 1))}
                  disabled={activePage === 1}
                >
                  <FaChevronLeft />
                </button>
                <span className="px-4 py-3 bg-[#10ADB8] text-white">
                  {activePage}/{totalPages}
                </span>
                <button
                  className="p-3 text-gray-500"
                  onClick={() =>
                    setActivePage((p) => Math.min(p + 1, totalPages))
                  }
                  disabled={activePage === totalPages}
                >
                  <FaChevronRight />
                </button>
              </div>
            </footer>
          )}
          {activeVideo && (
            <div
              className="fixed inset-0 z-[300] flex items-center justify-center bg-black/75 p-4"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  closeVideoModal();
                }
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="video-modal-title"
                className="relative w-full max-w-[960px] rounded-lg bg-white p-3 shadow-2xl sm:p-5"
              >
                <button
                  ref={modalCloseRef}
                  type="button"
                  onClick={closeVideoModal}
                  aria-label="Close video"
                  className="absolute right-2 top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/75 text-2xl font-light text-white hover:bg-[#077A85] focus:outline-none focus:ring-2 focus:ring-white"
                >
                  ×
                </button>
                <div className="aspect-video w-full overflow-hidden bg-black">
                  <iframe
                    title={activeVideo.title}
                    src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}`}
                    className="h-full w-full border-0"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="pt-4 text-center">
                  <h2 id="video-modal-title" className="mb-3 font-semibold text-fontPrimary">
                    {activeVideo.title}
                  </h2>
                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideo.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full bg-white px-8 py-2 text-sm font-bold text-gray-500 border border-gray-400 hover:bg-[#077A85] hover:text-white"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
