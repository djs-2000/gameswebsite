import React, { useState } from 'react';
import { Library, Search, Play, ExternalLink } from 'lucide-react';

const KHAN_VIDEOS = [
  { id: '1', title: 'Introduction to Algebra', topic: 'Algebra', youtubeId: 'LwCRRUa8yTU' },
  { id: '2', title: 'Quadratic Equations', topic: 'Algebra', youtubeId: 'XoAt-XGZ5-o' },
  { id: '3', title: 'Introduction to Calculus', topic: 'Calculus', youtubeId: 'WUvTyaaNkzM' },
  { id: '4', title: 'The Chain Rule', topic: 'Calculus', youtubeId: 'H-yb6L_q66g' },
  { id: '5', title: 'Basic Geometry: Angles', topic: 'Geometry', youtubeId: '2JskI_L9EFA' },
  { id: '6', title: 'Pythagorean Theorem', topic: 'Geometry', youtubeId: 'AhFjfV7ApxE' },
  { id: '7', title: 'Trigonometry Ratios', topic: 'Trigonometry', youtubeId: '5tp74g4N8S8' },
  { id: '8', title: 'Unit Circle', topic: 'Trigonometry', youtubeId: '1m9p9iubMLU' },
];

const LearnHub: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredVideos = KHAN_VIDEOS.filter(video =>
    video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    video.topic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Library className="w-8 h-8 text-brand-primary" />
            Learn Hub
          </h1>
          <p className="text-slate-400 mt-1">High-quality lessons from Khan Academy.</p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search topics or videos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((video) => (
          <div
            key={video.id}
            className="group bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden hover:border-brand-primary/50 transition-all shadow-lg"
          >
            <div className="aspect-video relative overflow-hidden bg-slate-900">
              <img
                src={`https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                alt={video.title}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-brand-primary text-white rounded-full flex items-center justify-center shadow-2xl opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  <Play className="w-6 h-6 fill-current ml-1" />
                </div>
              </div>
              <div className="absolute top-3 left-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-slate-900/80 backdrop-blur px-2 py-1 rounded">
                  {video.topic}
                </span>
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-bold text-slate-100 mb-4 line-clamp-1 group-hover:text-brand-primary transition-colors">
                {video.title}
              </h3>
              <a
                href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-slate-900 hover:bg-slate-700 text-slate-300 text-sm font-medium py-2 rounded-lg transition-colors border border-slate-700"
              >
                Watch on YouTube
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {filteredVideos.length === 0 && (
        <div className="py-20 text-center">
          <Library className="w-12 h-12 text-slate-700 mx-auto mb-4" />
          <p className="text-slate-400">No videos found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default LearnHub;
