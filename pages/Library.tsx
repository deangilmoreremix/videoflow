import React, { useEffect, useState } from 'react';
import { Card, Badge, Button } from '../components/ui/Shared';
import { api } from '../services/api';
import { Video } from '../types';
import { Download, Play, Clock } from 'lucide-react';

export const Library = () => {
  const [videos, setVideos] = useState<Video[]>([]);

  useEffect(() => {
    api.avatar.getVideos().then(setVideos);
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white">Video Library</h1>
        <div className="flex gap-2">
          <select className="h-10 rounded-lg border border-slate-700 bg-slate-800 px-3 text-sm text-slate-300 focus:outline-none">
            <option>All Videos</option>
            <option>Completed</option>
            <option>Processing</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map((video) => (
          <Card key={video.id} className="overflow-hidden group">
            {/* Thumbnail Area */}
            <div className="relative aspect-[9/16] bg-slate-900">
              <img 
                src={video.thumbnailUrl} 
                alt="Video Thumbnail" 
                className={`h-full w-full object-cover transition-opacity ${video.status === 'processing' ? 'opacity-50' : 'opacity-100'}`}
              />
              
              {/* Overlay Actions */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                 {video.status === 'completed' && (
                   <>
                     <button className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-colors">
                       <Play className="h-5 w-5 text-white" fill="currentColor" />
                     </button>
                     <button className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-colors">
                       <Download className="h-5 w-5 text-white" />
                     </button>
                   </>
                 )}
              </div>

              {/* Status Badge */}
              <div className="absolute top-3 left-3">
                <Badge variant={video.status === 'completed' ? 'success' : video.status === 'processing' ? 'warning' : 'error'}>
                  {video.status}
                </Badge>
              </div>
            </div>

            {/* Info Area */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {new Date(video.createdAt).toLocaleDateString()}
                </p>
                <span className="text-[10px] font-mono uppercase text-slate-600 border border-slate-700 px-1 rounded">
                  {video.type}
                </span>
              </div>
              <p className="text-sm text-slate-300 line-clamp-2 font-medium" title={video.script}>
                "{video.script}"
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};