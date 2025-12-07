declare module 'movie-trailer' {
  type SearchOptions = {
    id?: boolean;
    multi?: boolean;
    year?: number | string;
  };

  function movieTrailer(title?: string, options?: SearchOptions): Promise<string>;

  export default movieTrailer;
}



