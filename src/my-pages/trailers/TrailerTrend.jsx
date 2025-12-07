import React, { useEffect, useState, useContext } from 'react'
import { MovieContext } from '../../../context/Context'
import { AiOutlineClose } from 'react-icons/ai';
import movieTrailer from 'movie-trailer';
import './TrailerTrend.css';

const TrailerTrend = ({ onClose, trendTitle, trendId }) => {
    const [videoUrl, setVideoUrl] = useState('')
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchTrailer = async () => {
          // Prefer fetching by showId from TMDB, fallback to title-based search if needed
          if (!trendId && !trendTitle) return
    
          setIsLoading(true)
          setError('')
    
          try {
            let youtubeUrl = ''
            if (trendId) {
              const videosRes = await fetch(`https://api.themoviedb.org/3/movie/${trendId}/videos?language=en-US`, {
                method: 'GET',
                headers: {
                  accept: 'application/json',
                  Authorization: `Bearer ${import.meta.env.VITE_TMDB_BEARER}`,

                }
              })
              const videosData = await videosRes.json()
              const yt = (videosData?.results || []).find(v => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser' || v.type === 'Clip'))
              if (yt?.key) {
                // Prefer embed URL for iframe playback
                youtubeUrl = `https://www.youtube.com/embed/${yt.key}?autoplay=1&playsinline=1&rel=0&modestbranding=1`
              }
            }
    
            if (!youtubeUrl && trendTitle) {
                const url = await movieTrailer(trendTitle)
                if (url) youtubeUrl = url
              }
      
              if (youtubeUrl) {
                setVideoUrl(youtubeUrl)
                console.log('Playing trailer URL:', youtubeUrl)
              } else {
                setError('No trailer found')
              }
            } catch (err) {
              setError('Failed to load trailer')
            } finally {
              setIsLoading(false)
            }
          }
      
          fetchTrailer()
        }, [trendId, trendTitle])

      if (!trendTitle) return null

  return (
    <div className="trailer-overlay">
      <button className="trailer-close-btn" onClick={onClose}>
        <AiOutlineClose />
      </button>
      
      <div className="trailer-player-container">
        {isLoading ? (
          <div className="trailer-loading">Loading trailer...</div>
        ) : error ? (
          <div className="trailer-error">
            {error}
            {videoUrl ? (
              <div style={{marginTop: '12px'}}>
                <a href={videoUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-danger">Open on YouTube</a>
              </div>
            ) : null}
          </div>
        ) : videoUrl ? (
          <div className="trailer-frame-wrapper">
            <iframe
              className="trailer-iframe"
              src={`${videoUrl}`}
              title="YouTube trailer player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="trailer-error">No trailer available</div>
        )}
      </div>
    </div>
  )
}

export default TrailerTrend