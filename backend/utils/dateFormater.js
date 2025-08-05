/**
 * Format a date to a specified format.
 * @param {Date} date - The date to format.
 * @param {String} format - The format string (e.g., 'YYYY-MM-DD HH:mm:ss').
 * @returns {String} - The formatted date string.
 */
function formatDate(date, format) {
    const map = {
        'YYYY': date.getFullYear(),
        'MM': ('0' + (date.getMonth() + 1)).slice(-2),
        'DD': ('0' + date.getDate()).slice(-2),
        'HH': ('0' + date.getHours()).slice(-2),
        'mm': ('0' + date.getMinutes()).slice(-2),
        'ss': ('0' + date.getSeconds()).slice(-2),
    };

    return format.replace(/YYYY|MM|DD|HH|mm|ss/g, matched => map[matched]);
}

module.exports = {
    formatDate,
};
