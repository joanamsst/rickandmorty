import React from 'react';
import EpisodeCard from './EpisodeCard';
import Pagination from '../common/Pagination';
import Loading from '../common/Loading';

const EpisodeList = ({ episodes, loading, page, totalPages, onPageChange }) => {
  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <div className="space-y-4">
        {episodes.map(episode => (
          <EpisodeCard key={episode.id} episode={episode} />
        ))}
      </div>

      {!loading && totalPages > 1 && (
        <Pagination 
          currentPage={page} 
          totalPages={totalPages} 
          onPageChange={onPageChange} 
        />
      )}
    </>
  );
};

export default EpisodeList;