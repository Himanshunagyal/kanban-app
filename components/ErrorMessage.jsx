import React from 'react';
import { AlertTriangle, Frown, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="flex items-center justify-center p-4">
      <div className="bg-white border-2 border-red-400 rounded-2xl p-6 max-w-md w-full shadow-lg">
        {/* Animated Error Icon */}
        <div className="relative mb-4">
          <div className="absolute inset-0 bg-red-100 rounded-full blur-xl opacity-50 animate-pulse"></div>
          <div className="relative w-20 h-20 mx-auto bg-gradient-to-br from-red-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
            <AlertTriangle className="w-10 h-10 text-white animate-bounce" />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-4">
          <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-2">
            Oops! Something broke
            <Frown className="w-6 h-6 text-red-500" />
          </h3>
          <p className="text-sm text-gray-500 italic">
            Don't worry, even the best code has bad days!
          </p>
        </div>

        {/* Error Message Box */}
        <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4 mb-4">
          <p className="text-sm text-red-700 font-medium">{message}</p>
        </div>

        {/* Fun Footer */}
        <div className="text-center">
          <p className="text-xs text-gray-400 mb-3">
            💡 Try refreshing or contact support if this keeps happening
          </p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-red-500 to-orange-500 text-white font-medium rounded-full hover:from-red-600 hover:to-orange-600 transition-all transform hover:scale-105 shadow-md"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          )}
        </div>

        {/* Decorative Elements */}
        <div className="flex justify-center gap-2 mt-4">
          <div className="w-2 h-2 bg-red-400 rounded-full animate-ping"></div>
          <div className="w-2 h-2 bg-orange-400 rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-ping" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;