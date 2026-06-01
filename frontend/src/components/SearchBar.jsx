import { useContext, useEffect, useRef } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useLocation } from 'react-router-dom'
import { FaSearch, FaTimes } from 'react-icons/fa'

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch, navigate } = useContext(ShopContext);
  const location = useLocation();
  const inputRef = useRef(null);

  // Auto-focus input when search opens
  useEffect(() => {
    if (showSearch && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showSearch]);

  // When search opens from a non-collection page, navigate to collection
  useEffect(() => {
    if (showSearch && !location.pathname.includes('collection')) {
      navigate('/collection');
    }
  }, [showSearch]);

  const handleClose = () => {
    setShowSearch(false);
    setSearch('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') handleClose();
  };

  if (!showSearch) return null;

  return (
    <div className='border-t border-gray-700 text-center bg-inherit'>
      <div className='inline-flex items-center justify-center border border-[#FAFAFA] px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2'>
        <FaSearch className='w-4 h-4 text-[#FAFAFA] mr-2 shrink-0' />
        <input
          ref={inputRef}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleKeyDown}
          className='flex-1 outline-none bg-inherit text-sm text-[#FAFAFA] placeholder-gray-400'
          type='text'
          placeholder='Search products...'
        />
        {search && (
          <FaTimes
            onClick={() => setSearch('')}
            className='w-3 h-3 text-gray-400 cursor-pointer ml-2 hover:text-white'
          />
        )}
      </div>
      <FaTimes
        onClick={handleClose}
        className='inline w-3 h-3 cursor-pointer text-[#FAFAFA] ml-2 hover:text-red-400'
      />
    </div>
  );
}

export default SearchBar