import React from 'react';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { INSTAGRAM_POSTS, CONTACT_INFO } from '../data/mockData';

export const InstagramFeed: React.FC = () => {
  return (
    <section className="py-20 relative bg-[#06070a] overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Instagram className="w-5 h-5 text-[#a855f7]" />
              <span className="text-xs font-bold text-[#a855f7] uppercase tracking-widest">
                {CONTACT_INFO.instagram}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase">
              Instagram-da <span className="gradient-text-animated">İzləyin</span>
            </h2>
          </div>

          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#a855f7] to-[#ff0055] text-white font-extrabold text-xs uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
          >
            <Instagram className="w-4 h-4" />
            <span>İzlə: @djgobeats</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 4-Grid Instagram Feed */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel p-2 rounded-3xl border border-white/10 hover:border-[#a855f7]/50 transition-all duration-300 group relative overflow-hidden block"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#0d0e17]">
                <img
                  src={post.imageUrl}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 backdrop-blur-xs">
                  <div className="flex items-center justify-between text-xs text-white font-bold">
                    <span className="flex items-center gap-1 text-[#ff0055]">
                      <Heart className="w-4 h-4 fill-current" /> {post.likes}
                    </span>
                    <span className="flex items-center gap-1 text-[#00f0ff]">
                      <MessageCircle className="w-4 h-4 fill-current" /> {post.comments}
                    </span>
                  </div>

                  <p className="text-xs text-gray-200 line-clamp-3 leading-snug">{post.caption}</p>

                  <span className="text-[10px] text-gray-400 font-mono">{post.date}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
