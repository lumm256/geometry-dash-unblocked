'use client';

import { Suspense } from 'react';
import { GameGrid } from './GameCard';
import { GameGridSkeleton } from './Skeleton';
import BlogPost from './BlogPost';
import blogData from '../data/blog.json';
const { blogPosts } = blogData;

// 游戏网格的骨架屏
const GameGridSuspense = ({ children, gridCols = "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6", skeletonCount = 6 }) => (
  <Suspense fallback={<GameGridSkeleton count={skeletonCount} gridCols={gridCols} />}>
    {children}
  </Suspense>
);

// 懒加载的游戏区域组件
const LazyGameSection = ({ 
  geometryDashGames,
  popularGames,
  newGames,
  googleGamesPreview,
  js13kGamesPreview,
  moreGames,
  allGamesCount
}) => {
  return (
    <>
      {/* Geometry Dash 系列专区 - 核心产品展示 */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-left">
            🎮 Complete Geometry Dash Collection
          </h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {geometryDashGames.length} games
          </span>
        </div>
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-4 mb-4">
          <p className="text-gray-700 dark:text-gray-300 text-sm">
            🚀 Experience all versions of the legendary rhythm-based platformer! From the classic Geometry Dash Unblocked to advanced versions with unique challenges.
          </p>
        </div>
        <GameGridSuspense>
          <GameGrid games={geometryDashGames} />
        </GameGridSuspense>
      </div>

      {/* Popular Games Grid */}
      {newGames && newGames.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-left">
              🆕 Latest Releases
            </h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {newGames.length} new games
            </span>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 rounded-lg p-4 mb-4">
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              ✨ Fresh additions to our collection! New Geometry Dash variants, fan-made levels, and unique spin-offs featuring the latest gameplay mechanics.
            </p>
          </div>
          <GameGridSuspense>
            <GameGrid games={newGames} />
          </GameGridSuspense>
        </div>
      )}

      {/* Trending Games Grid */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-left">🔥 Trending Now</h2>
        <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-3 mb-4">
          <p className="text-gray-700 dark:text-gray-300 text-sm">
            📈 The most popular games right now - see what everyone else is playing!
          </p>
        </div>
        <GameGridSuspense>
          <GameGrid games={popularGames} />
        </GameGridSuspense>
      </div>

      {/* Category Previews - 引导用户探索更多分类 */}
      {(googleGamesPreview.length > 0 || js13kGamesPreview.length > 0) && (
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-left">🎯 Explore More Game Categories</h2>
        
        {/* Google Games Preview */}
        {googleGamesPreview.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">🎲 Classic Google Games</h3>
              <a 
                href="/category/google-games/"
                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium text-sm transition-colors"
              >
                View All Google Games →
              </a>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3 mb-4">
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                🕹️ Timeless arcade classics reimagined by Google - Pac-Man, Snake, Minesweeper and more!
              </p>
            </div>
            <GameGridSuspense gridCols="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              <GameGrid games={googleGamesPreview} gridCols="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" />
            </GameGridSuspense>
          </div>
        )}

        {/* JS13K Games Preview */}
        {js13kGamesPreview.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">⚡ Minimalist JS13K Games</h3>
              <a 
                href="/category/js13k-games/"
                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium text-sm transition-colors"
              >
                View All JS13K Games →
              </a>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-3 mb-4">
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                💎 Incredible games built in just 13KB of code - showcasing creativity and technical mastery!
              </p>
            </div>
            <GameGridSuspense gridCols="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" skeletonCount={4}>
              <GameGrid games={js13kGamesPreview} gridCols="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" />
            </GameGridSuspense>
          </div>
        )}
      </div>
      )}

      {/* More Games Discovery Section */}
      {moreGames.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-left">🎲 Discover More Games</h2>
            <a 
              href="/all-games/"
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors"
            >
              🔍 Search All Games →
            </a>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900/20 rounded-lg p-3 mb-4">
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              🔍 Looking for something specific? Visit our <strong>All Games</strong> page to search by name, browse by category, or filter by rating. Over {allGamesCount}+ games to explore!
            </p>
          </div>
          <GameGridSuspense gridCols="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" skeletonCount={12}>
            <GameGrid games={moreGames} gridCols="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" />
          </GameGridSuspense>
        </div>
      )}



      {/* Blog Articles Section */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-left">📝 Latest Gaming Insights</h2>
          <a 
            href="/blog/"
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium text-sm transition-colors"
          >
            View All Articles →
          </a>
        </div>
        <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-3 mb-4">
          <p className="text-gray-700 dark:text-gray-300 text-sm">
            🧠 Expert tips, comprehensive reviews, and gaming insights to enhance your playing experience!
          </p>
        </div>
        
        {/* Featured Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.filter(post => post.published !== false).sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate)).slice(0, 3).map((post) => (
            <BlogPost 
              key={post.slug} 
              post={post} 
              variant="featured"
            />
          ))}
        </div>
      </div>

    </>
  );
};

export default LazyGameSection; 