import React from 'react';
import LocationCard from './LocationCard';
import Pagination from '../common/Pagination';
import Loading from '../common/Loading';

const LocationList = ({ locations, loading, page, totalPages, onPageChange }) => {
  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <div className="space-y-4">
        {locations.map(location => (
          <LocationCard key={location.id} location={location} />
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

export default LocationList;