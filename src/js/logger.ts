export default function logger() {
  const isProd = process.env.NODE_ENV === 'production';

  // Return an object with methods for each log level
  return {
    debug: (message: string, ...optionalParams: any) => {
      if (!isProd) {
        console.debug('DEBUG:', message, ...optionalParams);
      }
    },
    info: (message: string, ...optionalParams: any) => {
      console.info('INFO:', message, ...optionalParams);
    },
    warn: (message: string, ...optionalParams: any) => {
      console.warn('WARN:', message, ...optionalParams);
    },
    error: (message: string, ...optionalParams: any) => {
      console.error('ERROR:', message, ...optionalParams);
    },
  };
}
