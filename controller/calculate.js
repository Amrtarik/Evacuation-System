const sql = require('msnodesqlv8');
const { connectionString, query } = require('./DB');

// Constants
const EVACUATION_QUERY_PARAMS = `'Evacuation', 'Gate #1 OUT', 'Gate #2 OUT'`;
const EXPIRATION_DATE = new Date('2024-08-01');
const DEFAULT_ROW = {
  name: null,
  id: null,
  deviceName: null,
  cardNumber: null,
  time: null,
};

// Utility functions
const promisifyQuery = (connectionString, queryString) => {
  return new Promise((resolve, reject) => {
    sql.query(connectionString, queryString, (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows || []);
      }
    });
  });
};

const getEvacuationData = async () => {
  try {
    const queryString = query(EVACUATION_QUERY_PARAMS);
    const rows = await promisifyQuery(connectionString, queryString);
    return rows;
  } catch (error) {
    console.error('Database query error:', error);
    throw new Error('Failed to fetch evacuation data');
  }
};

const filterEvacuationRows = (rows) => {
  return rows.filter(row => row.deviceName === 'Evacuation');
};

const calculateNumbers = (rows) => {
  const filteredRows = filterEvacuationRows(rows);
  return {
    numberOfEvacuation: filteredRows.length,
    lastSeen: rows.length - filteredRows.length,
  };
};

// Middleware
exports.isExpired = (req, res, next) => {
  const envExpirationDate = process.env.EXPIRATION_DATE;
  const currentDate = new Date();
  
  const expirationDate = envExpirationDate ? new Date(envExpirationDate) : EXPIRATION_DATE;
  
  if (currentDate >= expirationDate) {
    return res.render('trialExp');
  }
  
  next();
};

// Controllers
exports.calculate = async (req, res) => {
  try {
    const rows = await getEvacuationData();
    
    // Ensure we always have at least one row for the view
    const processedRows = rows.length === 0 ? [DEFAULT_ROW] : rows;
    
    res.render('last-seen', { rows: processedRows });
  } catch (error) {
    console.error('Error in calculate controller:', error);
    res.status(500).render('error', { 
      message: 'Unable to retrieve evacuation data. Please try again later.' 
    });
  }
};

exports.calcNumbers = async (req, res) => {
  try {
    const rows = await getEvacuationData();
    const data = calculateNumbers(rows);
    
    res.render('index', data);
  } catch (error) {
    console.error('Error in calcNumbers controller:', error);
    res.status(500).render('error', { 
      message: 'Unable to calculate evacuation numbers. Please try again later.' 
    });
  }
};