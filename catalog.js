// Central catalog of all react-js-plugins utilities, grouped by category.
// Drives sidebar generation (sidebars.js) and is the source spec for doc pages.
// Each function: { name, slug, summary, code }

const catalog = [
  {
    id: 'lazyload',
    label: '⏳ Lazy Loading & Theming',
    fns: [
      { name: 'LazyLoader', summary: 'Wraps React.lazy around a dynamic import and returns a component that renders it inside a Suspense boundary (with a themed loading screen and NProgress bar) and an ErrorBoundary that auto-reloads the page on error in production.', code: `import { Routes, Route } from 'react-router-dom';

const Dashboard = LazyLoader(() => import('./pages/Dashboard'));

function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}` },
      { name: '_setLoaderTheme', summary: "Sets the dark/light background colors used by LazyLoader's loading screen fallback (selected at render time based on a theme value in localStorage).", code: `_setLoaderTheme({ dark: '#121212', light: '#fafafa' });` },
    ],
  },
  {
    id: 'api',
    label: '🌐 API & Networking',
    fns: [
      {
        name: 'createAxiosInstance',
        summary:
          'Creates a preconfigured Axios instance for authenticated API calls with automatic date formatting, optional encryption/decryption, data transformation, enhanced security, and built-in error handling.',
        code: `const apiPrivate = createAxiosInstance({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 30000,
  withCredentials: true,
  enableDateTransform: true,
  transformRequest: (data) => transform(data),
  transformResponse: (data) => transform(data),
  handleAuthError: async (instance, originalRequest, error) => {
    console.error('API Error:', error.message);
  },
});`,
      },
    ],
  },
  {
    id: 'array',
    label: '📚 Array Utilities',
    fns: [
      { name: '_arrayDiff', summary: 'Returns the difference between two arrays.', code: `const diff = _arrayDiff(['a', 'b'], ['b']); // ['a']` },
      { name: '_arrayIncludesObject', summary: 'Checks if an array contains an object (by value).', code: `_arrayIncludesObject(arr, obj);` },
      { name: '_arrayIntersection', summary: 'Returns common elements between two arrays.', code: `_arrayIntersection([1, 2, 3], [2, 3, 4]); // [2, 3]` },
      { name: '_arrayToObject', summary: 'Converts an array of key-value pairs to an object.', code: `_arrayToObject([['a', 1], ['b', 2]]); // { a: 1, b: 2 }` },
      { name: '_arrayToObjectByKey', summary: 'Converts an array of objects to an object using a key.', code: `_arrayToObjectByKey(users, 'id');` },
      { name: '_asyncMap', summary: 'Async map over array items one by one (sequential).', code: `const results = await _asyncMap(ids, fetchById);` },
      { name: '_throttle', summary: 'Returns a throttled wrapper that invokes the function immediately, then ignores subsequent calls until the given limit (ms) has elapsed.', code: `const throttled = _throttle((x) => console.log(x), 200);
throttled(1);` },
      { name: '_average', summary: 'Calculates the average of numbers in an array.', code: `_average([4, 8]); // 6` },
      { name: '_batchProcess', summary: 'Processes an array of data in asynchronous batches.', code: `await _batchProcess(myArray, 10, async (item) => {
  await handleItem(item);
});` },
      { name: '_deepCloneArray', summary: 'Deeply clones an array of objects.', code: `const cloned = _deepCloneArray(originalArray);` },
      { name: '_deepCompareArrays', summary: 'Checks if two arrays are deeply equal.', code: `const isEqual = _deepCompareArrays(arr1, arr2);` },
      { name: '_extractKeyValues', summary: 'Extracts all non-undefined values for a specific key from an array.', code: `const employees = [
  { id: 1, name: 'Alice' },
  { id: 2 },
  { id: 3, name: 'Bob' },
];
_extractKeyValues(employees, 'name'); // ['Alice', 'Bob']` },
      { name: '_extractNestedKeyValues', summary: 'Extracts all non-undefined values from a nested key path in an array of objects.', code: `const users = [
  { id: 1, address: { city: 'Mumbai' } },
  { id: 2, address: { city: 'Pune' } },
  { id: 3 },
];
_extractNestedKeyValues(users, 'address.city'); // ['Mumbai', 'Pune']` },
      { name: '_extractUniqueValues', summary: 'Extracts unique values from an array based on a specific key.', code: `const employees = [
  { id: 1, department: 'HR' },
  { id: 2, department: 'IT' },
  { id: 3, department: 'HR' },
];
_extractUniqueValues(employees, 'department'); // ['HR', 'IT']` },
      { name: '_filterArrayByKeyValue', summary: "Filters an array by a key-value match. Defaults to filtering where the key's value is true.", code: `const enabledUsers = _filterArrayByKeyValue(userList, 'isActive', true);` },
      { name: '_filterByMatchedKey', summary: 'Filters list1 based on matching key values from list2.', code: `const filtered = _filterByMatchedKey(usersList, activeUsers, 'userId');` },
      { name: '_filterByMatchingKey', summary: "Filters list1 by comparing the key's value in list2, with more validation than _filterByMatchedKey.", code: `const filtered = _filterByMatchingKey(productList, inStockItems, 'productId');` },
      { name: '_filterDuplicates', summary: 'Removes duplicates based on a specific object key.', code: `const unique = _filterDuplicates(users, 'id');` },
      { name: '_findObjectById', summary: 'Finds an object in an array by its id.', code: `const item = _findObjectById(items, '123');` },
      { name: '_flattenArray', summary: 'Flattens nested arrays by recursively extracting item.data if present.', code: `const flat = _flattenArray(nestedArray);` },
      { name: '_flattenArrayByKey', summary: 'Flattens an array of objects by extracting and combining values from a specified key.', code: `_flattenArrayByKey([{ id: 1, items: ['a', 'b'] }, { id: 2, items: ['c'] }], 'items');
// ['a', 'b', 'c']` },
      { name: '_getArrayOfObjectsByProperty', summary: 'Returns all objects with a specific property value.', code: `_getArrayOfObjectsByProperty(data, 'type', 'active');` },
      { name: '_getMaxMinValue', summary: 'Finds the max and min values in an array.', code: `const { max, min } = _getMaxMinValue([5, 2, 9]);` },
      { name: '_getUniqueValues', summary: 'Returns an array of unique values.', code: `const unique = _getUniqueValues([1, 2, 2, 3]);` },
      { name: '_groupBy', summary: 'Groups array items by a given key.', code: `const grouped = _groupBy(users, 'department');` },
      { name: '_hasElement', summary: 'Searches recursively in a menu tree to find an element by key and value.', code: `const found = _hasElement(menuItems, 'id', 5);` },
      { name: '_hasItem', summary: 'Searches recursively in a menu tree to find an item by path.', code: `const item = _hasItem(menuItems, '/dashboard');` },
      { name: '_isEmptyArray', summary: 'Checks if a given value is an empty array.', code: `const isEmpty = _isEmptyArray([]);` },
      { name: '_isInArray', summary: 'Checks if a value exists in an array.', code: `_isInArray(['a', 'b'], 'b'); // true` },
      { name: '_mapAsync', summary: 'Parallel async map over an array.', code: `const data = await _mapAsync(users, fetchDetails);` },
      { name: '_mergeArrays', summary: 'Merges two arrays and removes duplicates.', code: `const merged = _mergeArrays(arr1, arr2);` },
      { name: '_mergeArraysByKey', summary: 'Merges two arrays of objects based on a common key.', code: `const merged = _mergeArraysByKey(arr1, arr2, 'id');` },
      { name: '_removeFalsy', summary: "Removes all falsy values (false, 0, '', null, undefined, NaN) from an array.", code: `const cleaned = _removeFalsy([0, 1, false, 2, '', 3]); // [1, 2, 3]` },
      { name: '_sanitizeArray', summary: 'Validates that a value is a non-empty array, then filters out falsy values from it; returns [] (and logs a warning) for invalid input.', code: `const cleaned = _sanitizeArray([0, 1, false, 2, null, 3]);` },
      { name: '_removeDuplicateByKey', summary: 'Removes duplicates based on a specific key (e.g. id), keeping the first occurrence.', code: `const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 1, name: 'Alice Duplicate' },
];
const uniqueUsers = _removeDuplicateByKey(users, 'id');
// [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]` },
      { name: '_removeDuplicates', summary: 'Removes duplicate objects based on a key.', code: `const cleaned = _removeDuplicates(data, 'email');` },
      { name: '_sortByKey', summary: 'Sorts an array of objects by a specific key.', code: `const sorted = _sortByKey(products, 'price');` },
      { name: '_swapArrayByKey', summary: 'Sorts an array in descending order based on a key.', code: `const sorted = _swapArrayByKey(data, 'score');` },
      { name: '_swapArrayElements', summary: 'Swaps two elements in an array.', code: `_swapArrayElements(arr, 0, 1);` },
      { name: '_transformArray', summary: 'Applies a transformation function to each item in an array.', code: `const result = _transformArray(users, (user) => user.name);` },
      { name: '_updateObjectInArray', summary: 'Updates a matching object in an array by key-value.', code: `const updated = _updateObjectInArray(users, 'id', '123', { name: 'New Name' });` },
      { name: '_first', summary: 'Returns the first element of an array, or undefined if empty.', code: `_first([1, 2, 3]); // 1` },
      { name: '_last', summary: 'Returns the last element of an array, or undefined if empty.', code: `_last([1, 2, 3]); // 3` },
      { name: '_flattenDeep', summary: 'Recursively flattens a nested array to a single level.', code: `_flattenDeep([1, [2, [3, [4]]]]); // [1, 2, 3, 4]` },
      { name: '_compact', summary: 'Removes all falsy values from an array.', code: `_compact([0, 1, false, 2, '', 3]); // [1, 2, 3]` },
      { name: '_zip', summary: 'Combines multiple arrays into an array of grouped tuples, index by index.', code: `_zip([1, 2], ['a', 'b']); // [[1, 'a'], [2, 'b']]` },
      { name: '_countBy', summary: 'Groups array items by the result of an iteratee and counts items in each group.', code: `_countBy([1, 2, 3, 4], (n) => (n % 2 === 0 ? 'even' : 'odd'));
// { odd: 2, even: 2 }` },
      { name: '_partition', summary: 'Splits an array into two arrays based on a predicate: items that pass, and items that fail.', code: `const [evens, odds] = _partition([1, 2, 3, 4], (n) => n % 2 === 0);` },
      { name: '_replaceAt', summary: 'Returns a new array with the element at a given index replaced.', code: `_replaceAt([1, 2, 3], 1, 99); // [1, 99, 3]` },
      { name: '_removeAt', summary: 'Returns a new array with the element at a given index removed.', code: `_removeAt([1, 2, 3], 1); // [1, 3]` },
      { name: '_sumArray', summary: 'Returns the sum of an array of numbers.', code: `_sumArray([1, 2, 3]); // 6` },
    ],
  },
  {
    id: 'object',
    label: '🧩 Object Utilities',
    fns: [
      { name: '_deepClone', summary: 'Deep clones an object using JSON.stringify and JSON.parse.', code: `const clone = _deepClone(originalObj);` },
      { name: '_deepEqual', summary: 'Deep comparison between two objects.', code: `const isSame = _deepEqual(objA, objB);` },
      { name: '_deepMerge', summary: 'Recursively merges two objects.', code: `const merged = _deepMerge(obj1, obj2);` },
      { name: '_filterObjectByKey', summary: 'Filters an object based on allowed keys.', code: `_filterObjectByKey(user, ['id', 'name']);` },
      { name: '_flattenObject', summary: 'Flattens a nested object into dot-notation key-value pairs.', code: `const flat = _flattenObject({ a: { b: 1 } }); // { 'a.b': 1 }` },
      { name: '_getKeyByValue', summary: 'Returns the first key in an object with the matching value.', code: `const key = _getKeyByValue(obj, 'targetValue');` },
      { name: '_getKeysByValue', summary: 'Finds all keys in an object with a specific value.', code: `const keys = _getKeysByValue(obj, 'active');` },
      { name: '_getNestedProperty', summary: 'Retrieves a value from an object using a string path.', code: `const value = _getNestedProperty(user, 'profile.name');` },
      { name: '_getObjectValues', summary: 'Returns object values as an array.', code: `_getObjectValues({ a: 1, b: 2 }); // [1, 2]` },
      { name: '_getValueByKey', summary: 'Returns the value of a key from an object.', code: `const value = _getValueByKey(obj, 'username');` },
      { name: '_hasKey', summary: "Checks whether an object has a given key as an own property using Object.prototype.hasOwnProperty.", code: `const exists = _hasKey({ a: 1 }, 'a'); // true` },
      { name: '_hasValue', summary: "Returns true if a value is neither undefined nor null.", code: `const present = _hasValue(0); // true` },
      { name: '_isEmptyObject', summary: 'Checks if an object has no own properties.', code: `const isObjEmpty = _isEmptyObject({});` },
      { name: '_isEqual', summary: 'Checks deep equality of two values using JSON.stringify.', code: `const isSame = _isEqual(obj1, obj2);` },
      { name: '_mapObject', summary: 'Maps over an object and returns an array using a callback.', code: `const result = _mapObject(myObj, (key, value) => \`\${key}: \${value}\`);` },
      { name: '_mergeObjects', summary: "Merges two objects, giving priority to the second object's properties.", code: `const merged = _mergeObjects(obj1, obj2);` },
      { name: '_objectToArray', summary: 'Converts an object to an array of key-value pairs.', code: `_objectToArray({ a: 1 }); // [['a', 1]]` },
      { name: '_pick', summary: 'Returns a new object containing only the specified keys.', code: `_pick({ a: 1, b: 2, c: 3 }, ['a', 'c']); // { a: 1, c: 3 }` },
      { name: '_omit', summary: 'Returns a new object excluding the specified keys.', code: `_omit({ a: 1, b: 2, c: 3 }, ['b']); // { a: 1, c: 3 }` },
      { name: '_invert', summary: "Swaps an object's keys and values.", code: `_invert({ a: 'x', b: 'y' }); // { x: 'a', y: 'b' }` },
      { name: '_objectSize', summary: 'Returns the number of own enumerable properties on an object.', code: `_objectSize({ a: 1, b: 2 }); // 2` },
    ],
  },
  {
    id: 'form',
    label: '📝 Form Utilities',
    fns: [
      { name: '_initializeFormValues', summary: 'Initializes form values with empty strings for each field.', code: `const initialValues = _initializeFormValues(['name', 'email']);` },
      { name: '_isValidForm', summary: "Validates a Formik form and returns whether it's valid.", code: `const isValid = await _isValidForm(formRef);` },
      { name: '_setTouchedFields', summary: 'Marks all fields with errors as touched in a Formik form.', code: `_setTouchedFields(formRef, errors);` },
      { name: '_validateFormRef', summary: 'Returns form validity and error details from a Formik ref.', code: `const { isValid, errors } = await _validateFormRef(formRef);` },
    ],
  },
  {
    id: 'validation',
    label: '✅ Validation',
    fns: [
      { name: '_isBase64', summary: 'Checks if a string is a valid Base64-encoded value.', code: `const isValid = _isBase64('U29tZSB0ZXh0');` },
      { name: '_isBlob', summary: 'Checks if the input is a Blob.', code: `const isValid = _isBlob(new Blob(['text']));` },
      { name: '_isBoolean', summary: 'Checks if the input is a boolean.', code: `const isValid = _isBoolean(true);` },
      { name: '_isDate', summary: 'Checks if a string matches the YYYY-MM-DD date format.', code: `const isValid = _isDate('2025-04-09');` },
      { name: '_isDateObject', summary: 'Checks if the input is a valid Date object.', code: `const isValid = _isDateObject(new Date());` },
      { name: '_isDateTime', summary: 'Checks if a string matches the YYYY-MM-DDTHH:mm:ss format.', code: `const isValid = _isDateTime('2025-04-09T12:30:00');` },
      { name: '_isDateString', summary: 'Checks if the string can be parsed as a valid date.', code: `const isValid = _isDateString('2025-04-09');` },
      { name: '_isEvent', summary: 'Checks if the input is an instance of Event.', code: `const isValid = _isEvent(new Event('click'));` },
      { name: '_isFile', summary: 'Checks if the input is a File.', code: `const isValid = _isFile(new File([''], 'file.txt'));` },
      { name: '_isFormData', summary: 'Checks if the input is a FormData instance.', code: `const isValid = _isFormData(new FormData());` },
      { name: '_isFunction', summary: 'Checks if the input is a valid function.', code: `const isValid = _isFunction(() => {});` },
      { name: '_isHTMLElement', summary: 'Checks if the input is an instance of HTMLElement.', code: `const isValid = _isHTMLElement(document.body);` },
      { name: '_isJSON', summary: 'Checks if a string is valid JSON.', code: `const isValid = _isJSON('{"name":"John"}');` },
      { name: '_isNode', summary: 'Checks if the input is a Node.', code: `const isValid = _isNode(document.createTextNode('text'));` },
      { name: '_isNodeList', summary: 'Checks if the input is a NodeList.', code: `const isValid = _isNodeList(document.querySelectorAll('div'));` },
      { name: '_isNumber', summary: 'Checks if the input is a valid number.', code: `const isValid = _isNumber(123.45);` },
      { name: '_isPromise', summary: 'Checks if the input is a Promise.', code: `const isValid = _isPromise(Promise.resolve());` },
      { name: '_isRegExp', summary: 'Checks if the input is a regular expression.', code: `const isValid = _isRegExp(/abc/);` },
      { name: '_isValidString', summary: 'Checks if the input is a non-empty string.', code: `const isValid = _isValidString('Hello');` },
      { name: '_isTime', summary: 'Checks if a string is a valid 24-hour HH:mm format.', code: `const isValid = _isTime('23:59');` },
      { name: '_isURL', summary: 'Checks if a string is a valid URL format.', code: `const isValid = _isURL('https://example.com');` },
      { name: '_isURLSearchParams', summary: 'Checks if the input is a URLSearchParams instance.', code: `const isValid = _isURLSearchParams(new URLSearchParams());` },
      { name: '_isTruncate', summary: 'Checks if text would be truncated based on the character limit.', code: `_isTruncate('This is a long text example', 10);
// true` },
      { name: '_isCriteriaGroup', summary: 'Checks whether a given criteria node is a group node (has nested rules) rather than a single condition row.', code: `const isGroup = _isCriteriaGroup(node);` },
      { name: '_isArray', summary: 'Checks if the input is an array.', code: `const isValid = _isArray([1, 2, 3]);` },
      { name: '_isObject', summary: 'Checks if the input is a plain object.', code: `const isValid = _isObject({ a: 1 });` },
      { name: '_isString', summary: 'Checks if the input is a string.', code: `const isValid = _isString('hello');` },
      { name: '_isFiniteNumber', summary: 'Checks if the input is a finite number (excludes NaN, Infinity, -Infinity).', code: `const isValid = _isFiniteNumber(42);` },
      { name: '_isNull', summary: 'Checks if the input is strictly null.', code: `const isValid = _isNull(null); // true` },
      { name: '_isUndefined', summary: 'Checks if the input is strictly undefined.', code: `const isValid = _isUndefined(undefined); // true` },
      { name: '_isNullOrUndefined', summary: 'Checks if the input is either null or undefined.', code: `const isValid = _isNullOrUndefined(null); // true` },
      { name: '_isEven', summary: 'Checks if a number is even.', code: `const even = _isEven(4); // true` },
      { name: '_isOdd', summary: 'Checks if a number is odd.', code: `const odd = _isOdd(3); // true` },
      { name: '_isObjectEmpty', summary: 'Checks if an object has no own enumerable properties.', code: `const empty = _isObjectEmpty({}); // true` },
      { name: '_isToday', summary: "Checks if a given date falls on today's date.", code: `const today = _isToday(new Date()); // true` },
      { name: '_isFutureDate', summary: 'Checks if a given date is after the current date/time.', code: `const future = _isFutureDate(new Date('2099-01-01')); // true` },
      { name: '_isPastDate', summary: 'Checks if a given date is before the current date/time.', code: `const past = _isPastDate(new Date('2000-01-01')); // true` },
    ],
  },
  {
    id: 'security',
    label: '🔐 Security & Encryption',
    fns: [
      { name: '_encryptJson', summary: 'Encrypts a JSON object using AES encryption with a secret key.', code: `const encrypted = _encryptJson({ name: 'John' }, 'secret123');` },
      { name: '_decryptJson', summary: 'Decrypts an AES-encrypted JSON string using a secret key.', code: `const decrypted = _decryptJson(encryptedString, 'secret123');` },
      { name: '_encryptString', summary: 'Encrypts a plain string using AES encryption, with optional random IV.', code: `const result = _encryptString('mySecretText', 'secretKey');` },
      { name: '_decryptString', summary: 'Decrypts an AES-encrypted string using the provided IV and secret key.', code: `const plainText = _decryptString(ciphertext, iv, 'secretKey');` },
      { name: '_encryptData', summary: 'Encrypts payload or data using AES encryption with a static IV.', code: `const result = _encryptData({
  data: { userId: 123, role: 'admin' },
  secretKey: 'Base64EncodedSecretKey',
  iv: 'Base64EncodedIV',
});` },
      { name: '_decryptData', summary: 'Decrypts encrypted data (produced by _encryptData) back into the original string or object.', code: `const result = _decryptData({
  data: 'U2FsdGVkX1+wZyF1ZmFjN1pnWlZ5YVhT0sw==',
  secretKey: 'Base64EncodedSecretKey',
  iv: 'Base64EncodedIV',
});` },
      { name: '_escapeHTML', summary: 'Escapes special HTML characters to prevent injection or rendering issues.', code: `const safeHTML = _escapeHTML('<div class="test">Tom & Jerry</div>');
// '&lt;div class=&quot;test&quot;&gt;Tom &amp; Jerry&lt;/div&gt;'` },
      { name: '_generatePassword', summary: 'Generates a strong random password with mixed characters.', code: `const newPassword = _generatePassword(12);` },
    ],
  },
  {
    id: 'dom',
    label: '🖱️ DOM & Events',
    fns: [
      { name: '_addEventListenerToElement', summary: 'Attaches an event listener to a DOM element.', code: `_addEventListenerToElement('#my-btn', 'click', handleClick);` },
      { name: '_allowAlphaKeys', summary: 'Allows only alphabetic input and valid control keys.', code: `<input onKeyDown={_allowAlphaKeys} />` },
      { name: '_allowAlphaNumericKeys', summary: 'Allows only alphanumeric keys during typing.', code: `document.addEventListener('keydown', _allowAlphaNumericKeys);` },
      { name: '_allowDecimalKeys', summary: 'Allows only decimal input and valid control keys.', code: `<input onKeyDown={_allowDecimalKeys} />` },
      { name: '_clearNode', summary: 'Hides specific sibling DOM nodes relative to a base element.', code: `_clearNode('.my-element', [{ type: 'previous', steps: 1 }]);` },
      { name: '_cloneElement', summary: 'Clones a DOM element.', code: `const clone = _cloneElement('.to-clone');` },
      { name: '_domSelector', summary: 'Selects a single or all DOM elements matching a CSS selector.', code: `const el = _domSelector('#myElement');
const elements = _domSelector('.list-item', true);` },
      { name: '_getChildElements', summary: 'Returns child elements of a selector.', code: `const children = _getChildElements('.container');` },
      { name: '_getElementAttribute', summary: "Gets the value of an element's attribute.", code: `const id = _getElementAttribute('.item', 'data-id');` },
      { name: '_getElementsByClass', summary: 'Returns elements with a given class.', code: `const elements = _getElementsByClass('my-class');` },
      { name: '_getElementsByTag', summary: 'Returns elements with a given tag name.', code: `const buttons = _getElementsByTag('button');` },
      { name: '_getParent', summary: 'Returns the parent of a DOM element.', code: `const parent = _getParent('.child');` },
      { name: '_getScrollPosition', summary: 'Returns the current window scroll position.', code: `const { scrollX, scrollY } = _getScrollPosition();` },
      { name: '_handlePasteAlphabetKeys', summary: 'Prevents pasting non-alphabetic characters.', code: `<input onPaste={_handlePasteAlphabetKeys} />` },
      { name: '_handlePasteDecimalKeys', summary: 'Prevents pasting invalid decimal values.', code: `<input onPaste={_handlePasteDecimalKeys} />` },
      { name: '_hideElement', summary: "Hides a DOM element by setting its display style to 'none'.", code: `_hideElement('#modal');` },
      { name: '_insertHTML', summary: 'Injects HTML at a specific position.', code: `_insertHTML('#box', 'beforeend', '<div>Hello</div>');` },
      { name: '_isDocumentLoaded', summary: 'Checks if the document has fully loaded.', code: `if (_isDocumentLoaded()) { /* safe to run code */ }` },
      { name: '_isElementInViewport', summary: 'Checks if an element is visible in the viewport.', code: `const isVisible = _isElementInViewport('.my-element');` },
      { name: '_isElementPresent', summary: 'Checks if an element exists in the DOM.', code: `const exists = _isElementPresent('.my-element');` },
      { name: '_onDOMLoad', summary: 'Executes the callback when the DOM is fully parsed, but before images and other resources are necessarily loaded.', code: `_onDOMLoad(() => {
  const el = document.getElementById('app');
  console.log('DOM ready:', el);
});` },
      { name: '_onFullReload', summary: 'Executes the callback only when the page is reloaded (not on SPA route changes or soft navigation).', code: `_onFullReload(() => {
  console.log('Page was fully reloaded.');
});` },
      { name: '_onWindowLoad', summary: 'Executes the callback when the entire window is fully loaded, including all images and assets.', code: `_onWindowLoad(() => {
  console.log('Window fully loaded!');
});` },
      { name: '_reloadAfterLoad', summary: 'Reloads the page after a delay post-load.', code: `_reloadAfterLoad(3000); // Reload 3s after load` },
      { name: '_removeAllChildren', summary: 'Clears all child nodes of an element.', code: `_removeAllChildren('#container');` },
      { name: '_removeElement', summary: 'Removes the first matched DOM element from the document.', code: `_removeElement('#banner');` },
      { name: '_removeElementAttribute', summary: 'Removes an attribute from an element.', code: `_removeElementAttribute('.item', 'data-id');` },
      { name: '_removeEventListenerFromElement', summary: 'Removes a specific event listener.', code: `_removeEventListenerFromElement('#my-btn', 'click', handleClick);` },
      { name: '_removeNode', summary: 'Removes all matched DOM elements from the document.', code: `_removeNode('.temp-item');` },
      { name: '_removeSafeElement', summary: 'Safely removes an element if it exists and has a parent.', code: `_removeSafeElement('#popup');` },
      { name: '_replaceContent', summary: 'Replaces the inner HTML of an element.', code: `_replaceContent('#content', '<p>New content</p>');` },
      { name: '_runOnIframeLoad', summary: 'Runs a callback when an iframe finishes loading.', code: `_runOnIframeLoad('#myIframe', () => console.log('Loaded'));` },
      { name: '_scrollToElement', summary: 'Scrolls smoothly to an element.', code: `_scrollToElement('#target');` },
      { name: '_scrollToTop', summary: 'Scrolls the page smoothly to the top.', code: `_scrollToTop();` },
      { name: '_setElementAttribute', summary: 'Sets an attribute on a DOM element.', code: `_setElementAttribute('.item', 'data-id', '123');` },
      { name: '_setElementDisabled', summary: 'Enables or disables a DOM element.', code: `_setElementDisabled('#submit-btn', true);` },
      { name: '_setMultipleStyles', summary: 'Applies multiple CSS styles to an element.', code: `_setMultipleStyles('.card', { color: 'red', fontWeight: 'bold' });` },
      { name: '_showElement', summary: "Displays a hidden DOM element using the provided displayType (default is 'block').", code: `_showElement('#modal');
_showElement('#modal', 'flex');` },
    ],
  },
  {
    id: 'file',
    label: '📁 File & Data Export',
    fns: [
      { name: '_base64ToBlob', summary: 'Converts a base64-encoded string into a Blob object.', code: `const blob = _base64ToBlob(base64String);` },
      { name: '_downloadBase64File', summary: 'Downloads any base64-encoded data as a file with a specified filename and extension.', code: `const base64Image = 'iVBORw0KGgoAAAANSUhEUgAAA...';
_downloadBase64File(base64Image, 'my-picture.png');

const base64PDF = 'JVBERi0xLjQKJeLjz9MNCjEgMCBvYmoK...';
_downloadBase64File(base64PDF, 'invoice.pdf');` },
      { name: '_downloadBlob', summary: 'Triggers download of a Blob object.', code: `_downloadBlob(blob, 'myfile.pdf');` },
      { name: '_downloadFile', summary: "Downloads a file from an HTTP-like response object, inferring the file extension from the response's content-type header and appending it to the default filename.", code: `_downloadFile(axiosResponse, 'export');
// saves e.g. 'export.pdf' depending on content-type` },
      { name: '_exportExcel', summary: 'Exports JSON data to an Excel or CSV file.', code: `await _exportExcel({
  data: [
    { name: 'siya', age: 5 },
    { name: 'riya', age: 6 },
  ],
  filename: 'users',
})
  .then(() => console.log('Export successful'))
  .catch((err) => console.error('Export failed:', err.message));` },
      { name: '_fileToBase64', summary: 'Converts a file to a base64-encoded string.', code: `const base64 = await _fileToBase64(file);` },
      { name: '_uint8ArrayToBlob', summary: 'Converts a Uint8Array into a Blob object with the specified MIME type.', code: `const blob = _uint8ArrayToBlob(uint8Array, 'application/pdf');` },
      { name: '_octetToBlob', summary: 'Converts raw binary data (ArrayBuffer, Uint8Array, or number[]) into a Blob object. Useful for handling octet-stream responses from APIs.', code: `const blob = _octetToBlob(arrayBuffer, 'image/png');` },
      { name: '_importExcel', summary: 'Imports data from an Excel file.', code: `const fileInputHandler = async (event) => {
  const { data, error } = await _importExcel(event);

  if (error) {
    console.error('Error:', error.message);
    return;
  }

  if (data) {
    console.log('Successfully parsed data:', data);
  }
};` },
      { name: '_importFile', summary: 'Imports a file, supporting multiple result formats: base64, buffer, file, uint8array.', code: `const handleChangeFile = async (file) => {
  const result = await _importFile(file, 'base64');
  console.log('result', result);
};` },
    ],
  },
  {
    id: 'browser',
    label: '🌍 Browser & Storage',
    fns: [
      { name: '_navigate', summary: 'Navigates to a new path with optional state and replace behavior.', code: `_navigate('/about', { state: { user: 'sia' }, replace: true });` },
      { name: '_go', summary: 'Navigates through the history stack by a specified number of steps.', code: `_go(-2); // Go back 2 pages
_go(1); // Go forward 1 page` },
      { name: '_goBack', summary: 'Navigates to the previous page in history.', code: `_goBack(); // Equivalent to browser back button` },
      { name: '_goForward', summary: 'Navigates to the next page in history.', code: `_goForward(); // Equivalent to browser forward button` },
      { name: '_getCurrentPath', summary: 'Returns the current pathname from the navigation state.', code: `_getCurrentPath(); // e.g., '/about'` },
      { name: '_getCurrentState', summary: 'Returns the current navigation state object.', code: `_getCurrentState(); // e.g., { user: 'sia' }` },
      { name: '_getLocation', summary: 'Returns both the current path and state as an object.', code: `_getLocation(); // e.g., { pathname: '/about', state: { user: 'sia' } }` },
      { name: '_getTypedState', summary: 'Returns the current navigation state with TypeScript type safety.', code: `interface UserState { name: string; age: number; }
_getTypedState<UserState>(); // Returns typed state or null` },
      { name: '_clearRouteState', summary: "Removes the route state from the browser's history without reloading the page, keeping the current path intact.", code: `_clearRouteState('/dashboard');` },
      { name: '_findExactRoute', summary: 'Finds an exact route match from an array of routes based on a pathname.', code: `_findExactRoute([{ path: '/users' }, { path: '/users/:id' }], '/users/123');
// { path: '/users/:id' }` },
      { name: '_copyText', summary: 'Copies the provided text to the clipboard, using modern APIs with a fallback for older browsers.', code: `const success = await _copyText('Hello, clipboard!');
if (success) {
  console.log('Text copied successfully');
}` },
      { name: '_getBrowserInfo', summary: 'Returns the name of the browser (e.g., Chrome, Firefox).', code: `const browser = _getBrowserInfo();` },
      { name: '_getCookie', summary: 'Retrieves a cookie value by its name.', code: `const token = _getCookie('auth_token');` },
      { name: '_getQueryString', summary: 'Returns the query string from the current URL, supporting both ?search and #hash?search formats.', code: `const query = _getQueryString();
console.log('Query string:', query); // Example: ?id=123` },
      { name: '_getStorage', summary: 'Handles local/session storage actions like GET, SET, REMOVE, CLEAR.', code: `const data = _getStorage({ action: 'GET', type: 'local', key: 'user' });` },
      { name: '_isMobile', summary: 'Detects if the current device is a mobile device.', code: `const mobile = _isMobile();` },
      { name: '_pasteText', summary: 'Retrieves and returns the current text content from the clipboard, using modern APIs with a fallback for older browsers.', code: `const text = await _pasteText();
if (text) {
  console.log('Pasted text:', text);
}` },
      { name: '_setCookie', summary: 'Sets a cookie with a name, value, and expiry (in days).', code: `_setCookie('auth_token', 'abc123', 7);` },
    ],
  },
  {
    id: 'string',
    label: '🔤 String Utilities',
    fns: [
      { name: '_bytesToSize', summary: 'Converts a byte size into a human-readable format.', code: `const size = _bytesToSize(1024); // '1 KB'` },
      { name: '_capitalize', summary: 'Capitalizes the first character of a string.', code: `const name = _capitalize('john'); // 'John'` },
      { name: '_truncateText', summary: 'Truncates text to a specified character limit and adds an ellipsis if truncated.', code: `_truncateText('This is a long text example', 10);
// 'This is a…'` },
      { name: '_countWords', summary: 'Counts the number of words in a string by trimming whitespace and splitting by spaces.', code: `const wordCount = _countWords('  Hello world! How are you?  '); // 5` },
      { name: '_decodeURI', summary: 'Decodes an encoded URI component back to its original readable string format.', code: `const decoded = _decodeURI('hello%20world%402024'); // 'hello world@2024'` },
      { name: '_encodeURI', summary: 'Encodes a URI component by escaping special characters to make it safe for use in URLs.', code: `const encoded = _encodeURI('hello world@2024'); // 'hello%20world%402024'` },
      { name: '_escapeRegExpMatch', summary: 'Escapes special characters for regex matching.', code: `const escaped = _escapeRegExpMatch('a+b*c');` },
      { name: '_isExactMatch', summary: 'Checks if a string contains an exact word match using regex.', code: `const match = _isExactMatch('The quick brown fox', 'quick');` },
      { name: '_parseJSON', summary: 'Securely parses a JSON string and returns a fully deep-parsed JavaScript object, preventing errors from malformed or nested JSON data.', code: `const obj = _parseJSON(jsonString);` },
      { name: '_stringifyJSON', summary: 'Securely serializes a JavaScript object into a JSON string, ensuring proper handling of nested structures and special characters.', code: `const str = _stringifyJSON(obj);` },
      { name: '_toCamelCase', summary: 'Converts kebab-case or snake_case to camelCase.', code: `_toCamelCase('hello_world'); // helloWorld` },
      { name: '_toTitleCase', summary: 'Converts a string to Title Case, capitalizing the first letter of each word.', code: `_toTitleCase('hello world'); // 'Hello World'` },
      { name: '_toKeyString', summary: 'Converts a string into a normalized key-safe string (e.g. for use as an object key or identifier).', code: `_toKeyString('User Name!'); // 'user_name'` },
      { name: '_padStart', summary: "Pads a string to a target length by adding a fill string at the start.", code: `_padStart('5', 3, '0'); // '005'` },
      { name: '_padEnd', summary: "Pads a string to a target length by adding a fill string at the end.", code: `_padEnd('5', 3, '0'); // '500'` },
      { name: '_repeat', summary: 'Repeats a string a given number of times.', code: `_repeat('ab', 3); // 'ababab'` },
      { name: '_reverseString', summary: 'Reverses the characters of a string.', code: `_reverseString('hello'); // 'olleh'` },
      { name: '_countOccurrences', summary: 'Counts how many times a substring occurs within a string.', code: `_countOccurrences('banana', 'a'); // 3` },
      { name: '_slugify', summary: 'Converts a string into a URL-friendly slug.', code: `_slugify('Hello, World!'); // 'hello-world'` },
      { name: '_stripHTML', summary: 'Removes HTML tags from a string, leaving only the text content.', code: `_stripHTML('<p>Hello <b>World</b></p>'); // 'Hello World'` },
      { name: '_wordCount', summary: 'Counts the number of words in a string.', code: `_wordCount('The quick brown fox'); // 4` },
      { name: '_randomString', summary: 'Generates a random alphanumeric string of a given length.', code: `const id = _randomString(8);` },
      { name: '_formatTimeAgo', summary: "Formats a date as a relative 'time ago' string (e.g. '5 minutes ago').", code: `_formatTimeAgo(new Date(Date.now() - 5 * 60000)); // '5 minutes ago'` },
    ],
  },
  {
    id: 'date',
    label: '📅 Date & Time',
    fns: [
      { name: '_dateFormat', summary: 'Formats a date using Moment.js with the specified format.', code: `const formatted = _dateFormat(new Date(), 'YYYY-MM-DD');` },
      { name: '_dateTransformer', summary: 'Recursively formats all dates in an object or array.', code: `const result = _dateTransformer(data);` },
      { name: '_formatDate', summary: 'Formats a date based on a custom pattern.', code: `_formatDate(new Date(), 'YMD'); // e.g., 'Apr 9, 2025'` },
      { name: '_formatInternationalDate', summary: 'Formats a date according to locale, timezone, and preset or custom format.', code: `const formatted = _formatInternationalDate('2024-07-09T10:00:00Z', {
  country: 'IN',
  timezone: 'Asia/Kolkata',
  format: 'DATETIME_SHORT',
}); // '9/7/2024, 3:30 pm'` },
      { name: '_getFinancialYear', summary: "Returns the current financial year based on today's date.", code: `const fy = _getFinancialYear();` },
      { name: '_localeDateFormat', summary: "Formats a date using Intl.DateTimeFormat for a given locale (default 'en-IN') with default year/month/day options that can be overridden.", code: `const formatted = _localeDateFormat(new Date(), 'en-IN');` },
      { name: '_getStartStopTime', summary: "Returns the start and end datetime of a given date's month in a specified format.", code: `const { startTime, stopTime } = _getStartStopTime(new Date());` },
      { name: '_convertLocalToUTC', summary: 'Converts a local date/time (your system timezone) into a UTC ISO timestamp.', code: `const utc = _convertLocalToUTC('2022-11-24T17:45:50');
console.log(utc);
// '2022-11-24T12:15:50.000Z'` },
      { name: '_convertUTCToLocal', summary: "Converts a UTC timestamp (with or without Z) into a local Date object based on the system's timezone.", code: `const local = _convertUTCToLocal('2022-11-24T12:15:50Z');
console.log(local);
// Mon Nov 24 2022 17:45:50 GMT+0530 (India Standard Time)` },
      { name: '_globalizeDateTime', summary: 'Converts a date/time to a specific time zone and format.', code: `const localized = _globalizeDateTime('2024-07-09T12:00:00', {
  timeZone: 'Asia/Kolkata',
  format: 'yyyy-MM-dd HH:mm',
}); // '2024-07-09 17:30'` },
      { name: '_isLeapYear', summary: 'Determines whether a given year is a leap year based on calendar rules.', code: `const isLeap = _isLeapYear(2024); // true` },
      { name: '_isWeekend', summary: 'Checks if a given date falls on a weekend (Saturday or Sunday).', code: `const weekend = _isWeekend(new Date('2025-06-08')); // true (Sunday)` },
      { name: '_addDays', summary: 'Returns a new Date with a given number of days added (or subtracted, if negative).', code: `_addDays(new Date('2025-01-01'), 10); // 2025-01-11` },
      { name: '_diffInDays', summary: 'Returns the whole number of days between two dates.', code: `_diffInDays(new Date('2025-01-01'), new Date('2025-01-11')); // 10` },
      { name: '_startOfDay', summary: 'Returns a new Date set to midnight (00:00:00.000) of the given date.', code: `_startOfDay(new Date('2025-06-08T15:30:00'));
// 2025-06-08T00:00:00.000` },
      { name: '_endOfDay', summary: 'Returns a new Date set to the last millisecond (23:59:59.999) of the given date.', code: `_endOfDay(new Date('2025-06-08T15:30:00'));
// 2025-06-08T23:59:59.999` },
    ],
  },
  {
    id: 'number',
    label: '🔢 Number & Currency',
    fns: [
      { name: '_calPercentage', summary: 'Calculates the percentage of a value relative to a total.', code: `_calPercentage(40, 200); // 20` },
      { name: '_convertToCurrency', summary: 'Converts a number to a formatted currency string.', code: `const price = _convertToCurrency(2500, 'INR');` },
      { name: '_getPriceAfterTax', summary: 'Adds tax to a given price.', code: `_getPriceAfterTax(100, 18); // 118` },
      { name: '_snipDecimals', summary: 'Truncates (does not round) a number or numeric string to a given number of decimal places, returning a string.', code: `const trimmed = _snipDecimals(12.34567, 2); // '12.34'` },
      { name: '_thousandSeparator', summary: 'Formats a number with thousand separators and fixed decimal precision.', code: `const formatted = _thousandSeparator(1234567.89);` },
      { name: '_clamp', summary: 'Restricts a number to lie within a given minimum and maximum range.', code: `_clamp(15, 0, 10); // 10` },
      { name: '_roundTo', summary: 'Rounds a number to a given number of decimal places.', code: `_roundTo(3.14159, 2); // 3.14` },
      { name: '_randomInt', summary: 'Returns a random integer between a minimum and maximum value (inclusive).', code: `_randomInt(1, 6); // e.g. 4` },
      { name: '_hexToRgb', summary: 'Converts a hex color string to an { r, g, b } object.', code: `_hexToRgb('#FF5733'); // { r: 255, g: 87, b: 51 }` },
      { name: '_rgbToHex', summary: 'Converts RGB values to a hex color string.', code: `_rgbToHex(255, 87, 51); // '#ff5733'` },
    ],
  },
  {
    id: 'utility',
    label: '🛠️ Utility & Helpers',
    fns: [
      { name: '_alert', summary: 'Shows a customizable alert modal.', code: `await _alert({ title: 'Test', text: 'Data saved successfully!' });` },
      { name: '_asyncDebounce', summary: 'Debounces an async function call.', code: `const debouncedFn = _asyncDebounce(fetchData, 500);
debouncedFn();` },
      { name: '_confirm', summary: 'Shows a customizable confirm modal.', code: `const confirmed = await _confirm({
  title: 'Are you sure?',
  text: 'Do you really want to delete this item?',
  icon: 'warning',
  confirmButtonText: 'Yes, delete it',
  cancelButtonText: 'No, cancel',
});

if (confirmed) {
  // proceed with delete
} else {
  // cancelled
}` },
      { name: '_dynamicReducer', summary: 'Creates a simple dynamic reducer using generic action handler logic.', code: `const reducer = _dynamicReducer(initialState);` },
      { name: '_UUID', summary: "Generates a unique UUID string using the browser's crypto API. Also available as _generateUUID.", code: `const id = _UUID();
console.log(id); // e.g., '3b12f1df-5232-4e6b-8f36-3a4e5f7f8b84'` },
      { name: '_genericReducer', summary: 'A generic reducer accepting predefined handlers for each action type.', code: `const reducer = _genericReducer(initialState, customActions);` },
      { name: '_handleApi', summary: 'Wraps an API call with success and error handling, executing the appropriate callback based on the result.', code: `_handleApi(
  getDetails({ name: 'sia' }),
  (res) => console.log(res),
  (err) => console.error(err)
);` },
      { name: '_handleChildrenMenu', summary: 'Recursively sets the assigned state and permissions of child nodes.', code: `_handleChildrenMenu(menuList, parentKey, checked);` },
      { name: '_handleParentNode', summary: 'Recursively updates parent permissions based on child permissions.', code: `_handleParentNode(menuList, menuId, permissionKey);` },
      { name: '_handleParentsMenu', summary: "Recursively updates a parent menu's assigned state and permissions based on its children.", code: `_handleParentsMenu(menuList, menuId);` },
      { name: '_handlePermissions', summary: 'Returns a new menu array with the target item\'s permission set for a given key, auto-syncing any "read" permission key and recomputing its assigned state.', code: `const updated = _handlePermissions(menuList, targetMenuObj, 'write', true);` },
      { name: '_handleSafe', summary: 'Executes a synchronous or asynchronous action safely, handling errors and an optional finally block without breaking the application.', code: `await _handleSafe(
  async () => {
    await someAsyncTask();
  },
  (error) => {
    console.error('Error occurred:', error);
  },
  () => {
    console.log('Cleanup after execution');
  }
);` },
      { name: '_isNotEmpty', summary: "Checks if a given value is not empty — returns false for empty arrays, empty objects, and falsy values like null, undefined, false, or ''.", code: `const isEmpty = _isNotEmpty([]);` },
      { name: '_log', summary: 'Logs a styled message to the console with a specified log level (log, info, warn, error).', code: `_log('UserService', 'Fetching user details...', 'info');` },
      { name: '_sleep', summary: 'Creates a delay for a given time using a Promise.', code: `await _sleep(1000); // Wait 1 second` },
      { name: '_promise', summary: 'Returns a Promise that resolves after the given number of milliseconds (identical implementation to _sleep).', code: `await _promise(500);` },
      { name: '_throwError', summary: 'Throws an error with an optional context object and logs it to the console.', code: `_throwError('Something went wrong');` },
      { name: '_debounce', summary: 'Returns a debounced wrapper that delays invoking a function until a given wait time has passed since the last call.', code: `const debounced = _debounce(() => search(query), 300);
debounced();` },
      { name: '_parseQueryString', summary: 'Parses a URL query string into a plain object of key-value pairs.', code: `_parseQueryString('?id=123&active=true');
// { id: '123', active: 'true' }` },
      { name: '_toQueryString', summary: 'Serializes a plain object into a URL query string.', code: `_toQueryString({ id: 123, active: true }); // 'id=123&active=true'` },
      { name: '_disableDevTools', summary: 'Disables common browser DevTools shortcuts and the right-click context menu, typically used in production builds.', code: `_disableDevTools();` },
      { name: '_injectCSS', summary: 'Injects a raw CSS string into the document as a <style> tag.', code: `_injectCSS('.hidden { display: none; }');` },
      { name: '_combineClasses', summary: 'Combines multiple class name values (strings, conditionals, arrays) into a single space-separated className string.', code: `_combineClasses('btn', isActive && 'btn-active', ['extra-class']);
// 'btn btn-active extra-class'` },
      { name: '_speak', summary: 'Speaks the given text aloud using the browser SpeechSynthesis API.', code: `_speak('Hello there!');` },
      { name: '_executeJsonLogic', summary: 'Evaluates a JsonLogic rule object against a data object and returns the result.', code: `_executeJsonLogic({ '==': [{ var: 'status' }, 'active'] }, { status: 'active' });
// true` },
      { name: '_convertKeysToLabelPairs', summary: 'Converts an object of key-value pairs into an array of { label, value } pairs, useful for populating select/dropdown options.', code: `_convertKeysToLabelPairs({ active: 'Active', inactive: 'Inactive' });
// [{ label: 'Active', value: 'active' }, { label: 'Inactive', value: 'inactive' }]` },
    ],
  },
  {
    id: 'criteria',
    label: '🧮 Criteria Builder',
    fns: [
      { name: '_createDefaultRow', summary: 'Creates a default, empty criteria row (a single condition) for use in a query/criteria builder.', code: `const row = _createDefaultRow();` },
      { name: '_createDefaultGroup', summary: 'Creates a default, empty criteria group (a container of rows/groups joined by AND/OR) for use in a query/criteria builder.', code: `const group = _createDefaultGroup();` },
      { name: '_parseValue', summary: "Parses a raw criteria value into its appropriate JavaScript type (number, boolean, date, etc.) based on the field's declared type.", code: `_parseValue('123', 'number'); // 123` },
      { name: '_buildCriteria', summary: 'Builds a nested criteria object (rows and groups) from a flat criteria structure.', code: `const criteria = _buildCriteria(flatRows);` },
      { name: '_buildFlatCriteria', summary: 'Flattens a nested criteria object (rows and groups) into a flat array structure.', code: `const flat = _buildFlatCriteria(criteria);` },
      { name: '_parseCriteria', summary: 'Parses a serialized criteria object/string back into a usable criteria tree.', code: `const criteria = _parseCriteria(serialized);` },
      { name: '_compactJson', summary: 'Serializes a criteria object into a compact JSON string, omitting empty or default fields.', code: `const json = _compactJson(criteria);` },
      { name: '_formatCriteriaPreview', summary: 'Formats a criteria object into a human-readable preview string (e.g. for display above a query builder).', code: `_formatCriteriaPreview(criteria); // "status = 'active' AND age > 18"` },
    ],
  },
  {
    id: 'licensing',
    label: '🔑 Licensing',
    fns: [
      { name: '_initialize', summary: 'Initializes the library with a license key, enabling licensed features for the current session.', code: `_initialize('YOUR-LICENSE-KEY');` },
      { name: 'isLicensed', summary: 'Returns whether the current session has a valid, active license.', code: `if (isLicensed()) {
  // licensed features available
}` },
      { name: 'getLicenseInfo', summary: 'Returns details about the current license (e.g. plan, expiry, seats) or null if unlicensed.', code: `const info = getLicenseInfo();` },
    ],
  },
];

module.exports = { catalog };
