import commonApi from './commonApi'

export const createShortUrl = (longUrl) => {
  return commonApi("shorten/", "POST", { long_url: longUrl });
};

export const getAllUrls = () => {
  return commonApi("urls/", "GET");
};