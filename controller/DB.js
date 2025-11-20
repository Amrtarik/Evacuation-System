require('dotenv').config('./../.env');
const serverName = 'ASA\\DEVELOPMENT';
const DBName = 'ZKAccess';
const DBUsername = process.env.DATABASE_USERNAME;
const DBPassword = process.env.DATABASE_PASSWORD;
const connectionString = `Driver={ODBC Driver 17 for SQL Server};Server=${serverName};Database=${DBName}; UId=${DBUsername}; PWD=${DBPassword}`;
const query = (except) => {
  return `SELECT u.Name name,
  u.USERID id,
  aml.device_name deviceName,
  aml.card_no cardNumber,
  CONVERT(varchar, last_login.last_login_time, 120) AS time
  FROM USERINFO u
  RIGHT JOIN acc_monitor_log aml ON u.CardNo = aml.card_no
  INNER JOIN (
  SELECT card_no, MAX(time) AS last_login_time
  FROM acc_monitor_log
  WHERE time >= DATEADD(hour, -24, GETDATE())
  GROUP BY card_no
  ) last_login ON aml.card_no = last_login.card_no AND aml.time = last_login.last_login_time
  WHERE device_name NOT IN (${except}) `;
};

module.exports = {
  query,
  connectionString,
};
