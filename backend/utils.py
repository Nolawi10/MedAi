"""
Utility Functions and Helpers
Common utilities used across the backend services
"""

import os
import json
import hashlib
import secrets
import logging
from datetime import datetime, timedelta
from typing import Any, Dict, List, Optional, Union
from functools import wraps
import asyncio
from pathlib import Path
import pickle
import csv
import uuid

logger = logging.getLogger(__name__)

# File operations
class FileManager:
    """File management utilities"""
    
    @staticmethod
    def ensure_directory(path: Union[str, Path]) -> Path:
        """Ensure directory exists"""
        path = Path(path)
        path.mkdir(parents=True, exist_ok=True)
        return path
    
    @staticmethod
    def save_json(data: Dict[str, Any], filepath: Union[str, Path]) -> bool:
        """Save data to JSON file"""
        try:
            filepath = Path(filepath)
            FileManager.ensure_directory(filepath.parent)
            
            with open(filepath, 'w', encoding='utf-8') as f:
                json.dump(data, f, indent=2, ensure_ascii=False, default=str)
            
            logger.info(f"JSON data saved to {filepath}")
            return True
            
        except Exception as e:
            logger.error(f"Error saving JSON to {filepath}: {str(e)}")
            return False
    
    @staticmethod
    def load_json(filepath: Union[str, Path]) -> Optional[Dict[str, Any]]:
        """Load data from JSON file"""
        try:
            filepath = Path(filepath)
            
            if not filepath.exists():
                logger.warning(f"JSON file not found: {filepath}")
                return None
            
            with open(filepath, 'r', encoding='utf-8') as f:
                data = json.load(f)
            
            logger.info(f"JSON data loaded from {filepath}")
            return data
            
        except Exception as e:
            logger.error(f"Error loading JSON from {filepath}: {str(e)}")
            return None
    
    @staticmethod
    def save_pickle(data: Any, filepath: Union[str, Path]) -> bool:
        """Save data to pickle file"""
        try:
            filepath = Path(filepath)
            FileManager.ensure_directory(filepath.parent)
            
            with open(filepath, 'wb') as f:
                pickle.dump(data, f)
            
            logger.info(f"Pickle data saved to {filepath}")
            return True
            
        except Exception as e:
            logger.error(f"Error saving pickle to {filepath}: {str(e)}")
            return False
    
    @staticmethod
    def load_pickle(filepath: Union[str, Path]) -> Optional[Any]:
        """Load data from pickle file"""
        try:
            filepath = Path(filepath)
            
            if not filepath.exists():
                logger.warning(f"Pickle file not found: {filepath}")
                return None
            
            with open(filepath, 'rb') as f:
                data = pickle.load(f)
            
            logger.info(f"Pickle data loaded from {filepath}")
            return data
            
        except Exception as e:
            logger.error(f"Error loading pickle from {filepath}: {str(e)}")
            return None
    
    @staticmethod
    def read_csv(filepath: Union[str, Path]) -> List[Dict[str, Any]]:
        """Read CSV file and return list of dictionaries"""
        try:
            filepath = Path(filepath)
            
            if not filepath.exists():
                logger.warning(f"CSV file not found: {filepath}")
                return []
            
            data = []
            with open(filepath, 'r', encoding='utf-8') as f:
                reader = csv.DictReader(f)
                for row in reader:
                    data.append(dict(row))
            
            logger.info(f"CSV data loaded from {filepath}, {len(data)} rows")
            return data
            
        except Exception as e:
            logger.error(f"Error reading CSV from {filepath}: {str(e)}")
            return []
    
    @staticmethod
    def write_csv(data: List[Dict[str, Any]], filepath: Union[str, Path]) -> bool:
        """Write data to CSV file"""
        try:
            filepath = Path(filepath)
            FileManager.ensure_directory(filepath.parent)
            
            if not data:
                logger.warning("No data to write to CSV")
                return False
            
            with open(filepath, 'w', newline='', encoding='utf-8') as f:
                writer = csv.DictWriter(f, fieldnames=data[0].keys())
                writer.writeheader()
                writer.writerows(data)
            
            logger.info(f"CSV data written to {filepath}, {len(data)} rows")
            return True
            
        except Exception as e:
            logger.error(f"Error writing CSV to {filepath}: {str(e)}")
            return False

# Security utilities
class SecurityUtils:
    """Security and encryption utilities"""
    
    @staticmethod
    def generate_token(length: int = 32) -> str:
        """Generate secure random token"""
        return secrets.token_urlsafe(length)
    
    @staticmethod
    def hash_string(text: str, salt: str = "") -> str:
        """Hash string with optional salt"""
        return hashlib.sha256((text + salt).encode()).hexdigest()
    
    @staticmethod
    def verify_hash(text: str, hash_value: str, salt: str = "") -> bool:
        """Verify hash against original text"""
        return SecurityUtils.hash_string(text, salt) == hash_value
    
    @staticmethod
    def generate_uuid() -> str:
        """Generate UUID"""
        return str(uuid.uuid4())
    
    @staticmethod
    def mask_sensitive_data(data: str, mask_char: str = "*", visible_chars: int = 4) -> str:
        """Mask sensitive data showing only first few characters"""
        if len(data) <= visible_chars:
            return mask_char * len(data)
        
        return data[:visible_chars] + mask_char * (len(data) - visible_chars)
    
    @staticmethod
    def sanitize_filename(filename: str) -> str:
        """Sanitize filename for safe file operations"""
        import re
        # Remove or replace unsafe characters
        filename = re.sub(r'[<>:"/\\|?*]', '_', filename)
        filename = re.sub(r'\s+', '_', filename)
        filename = re.sub(r'[^\w\-.]', '', filename)
        
        # Limit length
        if len(filename) > 255:
            filename = filename[:255]
        
        return filename

# Validation utilities
class ValidationUtils:
    """Data validation utilities"""
    
    @staticmethod
    def validate_email(email: str) -> bool:
        """Validate email format"""
        import re
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return re.match(pattern, email) is not None
    
    @staticmethod
    def validate_phone(phone: str) -> bool:
        """Validate phone number format"""
        import re
        # Accept international formats
        pattern = r'^\+?[\d\s\-\(\)]{10,}$'
        return re.match(pattern, phone) is not None
    
    @staticmethod
    def validate_password(password: str) -> Dict[str, Any]:
        """Validate password strength"""
        result = {
            "valid": True,
            "score": 0,
            "issues": []
        }
        
        if len(password) < 8:
            result["issues"].append("Password must be at least 8 characters long")
            result["valid"] = False
        
        if not any(c.isupper() for c in password):
            result["issues"].append("Password must contain at least one uppercase letter")
            result["valid"] = False
        
        if not any(c.islower() for c in password):
            result["issues"].append("Password must contain at least one lowercase letter")
            result["valid"] = False
        
        if not any(c.isdigit() for c in password):
            result["issues"].append("Password must contain at least one digit")
            result["valid"] = False
        
        # Calculate score
        score = 0
        if len(password) >= 8:
            score += 1
        if len(password) >= 12:
            score += 1
        if any(c.isupper() for c in password):
            score += 1
        if any(c.islower() for c in password):
            score += 1
        if any(c.isdigit() for c in password):
            score += 1
        if any(c in "!@#$%^&*()_+-=[]{}|;:,.<>?" for c in password):
            score += 1
        
        result["score"] = min(score, 5)
        
        return result
    
    @staticmethod
    def validate_date(date_string: str, format: str = "%Y-%m-%d") -> bool:
        """Validate date format"""
        try:
            datetime.strptime(date_string, format)
            return True
        except ValueError:
            return False
    
    @staticmethod
    def validate_url(url: str) -> bool:
        """Validate URL format"""
        import re
        pattern = r'^https?://(?:[-\w.])+(?:[:\d]+)?(?:/(?:[\w/_.])*(?:\?(?:[\w&=%.])*)?(?:#(?:\w*))?$'
        return re.match(pattern, url) is not None

# Date and time utilities
class DateUtils:
    """Date and time utilities"""
    
    @staticmethod
    def format_datetime(dt: datetime, format: str = "%Y-%m-%d %H:%M:%S") -> str:
        """Format datetime to string"""
        return dt.strftime(format)
    
    @staticmethod
    def parse_datetime(date_string: str, format: str = "%Y-%m-%d %H:%M:%S") -> Optional[datetime]:
        """Parse string to datetime"""
        try:
            return datetime.strptime(date_string, format)
        except ValueError:
            return None
    
    @staticmethod
    def get_age_from_birthdate(birthdate: datetime) -> int:
        """Calculate age from birthdate"""
        today = datetime.now()
        age = today.year - birthdate.year
        
        # Adjust if birthday hasn't occurred this year yet
        if today.month < birthdate.month or (today.month == birthdate.month and today.day < birthdate.day):
            age -= 1
        
        return age
    
    @staticmethod
    def get_time_ago(dt: datetime) -> str:
        """Get human-readable time ago string"""
        now = datetime.now()
        delta = now - dt
        
        if delta < timedelta(minutes=1):
            return "just now"
        elif delta < timedelta(hours=1):
            minutes = int(delta.total_seconds() / 60)
            return f"{minutes} minute{'s' if minutes != 1 else ''} ago"
        elif delta < timedelta(days=1):
            hours = int(delta.total_seconds() / 3600)
            return f"{hours} hour{'s' if hours != 1 else ''} ago"
        elif delta < timedelta(weeks=1):
            days = delta.days
            return f"{days} day{'s' if days != 1 else ''} ago"
        elif delta < timedelta(months=1):
            weeks = delta.days // 7
            return f"{weeks} week{'s' if weeks != 1 else ''} ago"
        elif delta < timedelta(years=1):
            months = delta.days // 30
            return f"{months} month{'s' if months != 1 else ''} ago"
        else:
            years = delta.days // 365
            return f"{years} year{'s' if years != 1 else ''} ago"
    
    @staticmethod
    def get_date_range(days: int) -> tuple:
        """Get date range for given number of days"""
        end_date = datetime.now()
        start_date = end_date - timedelta(days=days)
        return start_date, end_date
    
    @staticmethod
    def is_weekend(dt: datetime) -> bool:
        """Check if date is weekend"""
        return dt.weekday() >= 5  # Saturday = 5, Sunday = 6
    
    @staticmethod
    def add_business_days(dt: datetime, days: int) -> datetime:
        """Add business days to date"""
        result = dt
        added_days = 0
        
        while added_days < days:
            result += timedelta(days=1)
            if not DateUtils.is_weekend(result):
                added_days += 1
        
        return result

# String utilities
class StringUtils:
    """String manipulation utilities"""
    
    @staticmethod
    def slugify(text: str) -> str:
        """Convert string to URL-friendly slug"""
        import re
        # Convert to lowercase and replace spaces with hyphens
        slug = text.lower()
        slug = re.sub(r'[^\w\s-]', '', slug)
        slug = re.sub(r'[-\s]+', '-', slug)
        slug = slug.strip('-')
        return slug
    
    @staticmethod
    def truncate_text(text: str, max_length: int, suffix: str = "...") -> str:
        """Truncate text to maximum length"""
        if len(text) <= max_length:
            return text
        
        return text[:max_length - len(suffix)] + suffix
    
    @staticmethod
    def camel_case(text: str) -> str:
        """Convert string to camelCase"""
        words = text.split('_')
        return words[0].lower() + ''.join(word.capitalize() for word in words[1:])
    
    @staticmethod
    def snake_case(text: str) -> str:
        """Convert string to snake_case"""
        import re
        s1 = re.sub('(.)([A-Z][a-z]+)', r'\1_\2', text)
        s2 = re.sub('([a-z0-9])([A-Z])', r'\1_\2', s1)
        return s2.lower()
    
    @staticmethod
    def kebab_case(text: str) -> str:
        """Convert string to kebab-case"""
        return StringUtils.snake_case(text).replace('_', '-')
    
    @staticmethod
    def title_case(text: str) -> str:
        """Convert string to title case"""
        return text.title()
    
    @staticmethod
    def clean_whitespace(text: str) -> str:
        """Clean up whitespace in text"""
        import re
        # Replace multiple spaces with single space
        text = re.sub(r'\s+', ' ', text)
        # Remove leading/trailing whitespace
        return text.strip()
    
    @staticmethod
    def extract_numbers(text: str) -> List[int]:
        """Extract all numbers from text"""
        import re
        return [int(num) for num in re.findall(r'\d+', text)]
    
    @staticmethod
    def is_empty(text: str) -> bool:
        """Check if string is empty or contains only whitespace"""
        return not text or text.strip() == ""

# Data transformation utilities
class DataUtils:
    """Data transformation utilities"""
    
    @staticmethod
    def flatten_dict(d: Dict[str, Any], parent_key: str = '', sep: str = '.') -> Dict[str, Any]:
        """Flatten nested dictionary"""
        items = []
        for k, v in d.items():
            new_key = f"{parent_key}{sep}{k}" if parent_key else k
            if isinstance(v, dict):
                items.extend(DataUtils.flatten_dict(v, new_key, sep=sep).items())
            elif isinstance(v, list):
                for i, item in enumerate(v):
                    if isinstance(item, dict):
                        items.extend(DataUtils.flatten_dict(item, f"{new_key}{sep}{i}", sep=sep).items())
                    else:
                        items.append((f"{new_key}{sep}{i}", item))
            else:
                items.append((new_key, v))
        return dict(items)
    
    @staticmethod
    def unflatten_dict(d: Dict[str, Any], sep: str = '.') -> Dict[str, Any]:
        """Unflatten dictionary"""
        result = {}
        for key, value in d.items():
            parts = key.split(sep)
            current = result
            
            for part in parts[:-1]:
                if part not in current:
                    current[part] = {}
                current = current[part]
            
            current[parts[-1]] = value
        
        return result
    
    @staticmethod
    def remove_none_values(d: Dict[str, Any]) -> Dict[str, Any]:
        """Remove None values from dictionary"""
        return {k: v for k, v in d.items() if v is not None}
    
    @staticmethod
    def deep_merge(dict1: Dict[str, Any], dict2: Dict[str, Any]) -> Dict[str, Any]:
        """Deep merge two dictionaries"""
        result = dict1.copy()
        
        for key, value in dict2.items():
            if key in result and isinstance(result[key], dict) and isinstance(value, dict):
                result[key] = DataUtils.deep_merge(result[key], value)
            else:
                result[key] = value
        
        return result
    
    @staticmethod
    def chunk_list(lst: List[Any], chunk_size: int) -> List[List[Any]]:
        """Split list into chunks"""
        return [lst[i:i + chunk_size] for i in range(0, len(lst), chunk_size)]
    
    @staticmethod
    def safe_cast(value: Any, target_type: type, default: Any = None) -> Any:
        """Safely cast value to target type"""
        try:
            return target_type(value)
        except (ValueError, TypeError):
            return default

# Caching utilities
class CacheUtils:
    """Simple caching utilities"""
    
    def __init__(self):
        self.cache = {}
        self.timestamps = {}
    
    def get(self, key: str, max_age: Optional[timedelta] = None) -> Optional[Any]:
        """Get value from cache"""
        if key not in self.cache:
            return None
        
        if max_age and key in self.timestamps:
            if datetime.now() - self.timestamps[key] > max_age:
                self.delete(key)
                return None
        
        return self.cache[key]
    
    def set(self, key: str, value: Any, ttl: Optional[timedelta] = None):
        """Set value in cache"""
        self.cache[key] = value
        self.timestamps[key] = datetime.now()
        
        if ttl:
            # Schedule deletion after TTL (would need background task in real implementation)
            pass
    
    def delete(self, key: str):
        """Delete value from cache"""
        self.cache.pop(key, None)
        self.timestamps.pop(key, None)
    
    def clear(self):
        """Clear all cache"""
        self.cache.clear()
        self.timestamps.clear()
    
    def size(self) -> int:
        """Get cache size"""
        return len(self.cache)

# Decorators
def retry(max_attempts: int = 3, delay: float = 1.0, backoff: float = 2.0):
    """Retry decorator for functions"""
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            last_exception = None
            
            for attempt in range(max_attempts):
                try:
                    return await func(*args, **kwargs)
                except Exception as e:
                    last_exception = e
                    
                    if attempt == max_attempts - 1:
                        break
                    
                    wait_time = delay * (backoff ** attempt)
                    logger.warning(f"Attempt {attempt + 1} failed for {func.__name__}: {str(e)}. Retrying in {wait_time}s...")
                    await asyncio.sleep(wait_time)
            
            raise last_exception
        
        return wrapper
    return decorator

def cache_result(ttl: timedelta = timedelta(minutes=5)):
    """Cache result decorator"""
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            # Generate cache key
            cache_key = f"{func.__name__}_{hash(str(args))}_{hash(str(kwargs))}"
            
            # Try to get from cache
            cache = CacheUtils()
            result = cache.get(cache_key, ttl)
            
            if result is not None:
                return result
            
            # Execute function and cache result
            result = await func(*args, **kwargs)
            cache.set(cache_key, result, ttl)
            
            return result
        
        return wrapper
    return decorator

def rate_limit(calls: int, period: timedelta):
    """Rate limiting decorator"""
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            # Get client identifier (would use IP or user ID in real implementation)
            client_id = "default"
            
            # Check rate limit
            cache = CacheUtils()
            key = f"rate_limit_{func.__name__}_{client_id}"
            
            current_calls = cache.get(key) or 0
            
            if current_calls >= calls:
                raise Exception("Rate limit exceeded")
            
            # Increment counter
            cache.set(key, current_calls + 1, period)
            
            return await func(*args, **kwargs)
        
        return wrapper
    return decorator

# Global utility instances
file_manager = FileManager()
security_utils = SecurityUtils()
validation_utils = ValidationUtils()
date_utils = DateUtils()
string_utils = StringUtils()
data_utils = DataUtils()
cache_utils = CacheUtils()
