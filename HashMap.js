export default class HashMap {
  constructor() {
    this.capacity = 16;
    this.loadFactor = 0.75;
    this.buckets = new Array(this.capacity).fill(null);
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  calcLoadFactor(){
    return this.length() / this.capacity
  }

  set(key, value) {
    const index = this.hash(key);

    if (this.buckets[index] === null) {
      this.buckets[index] = [];
    }

    const element = this.buckets[index].find((kv) => kv.key === key);

    if (element) {
      element.value = value;
    } else {
      this.buckets[index].push({ key, value });
      if (this.length() / this.capacity > this.loadFactor) {
        this.increaseCapacity();
      }
    }
  }

  increaseCapacity() {
    this.capacity *= 2;
    const temp = this.entries();
    this.clear();
    temp.forEach((kv) => {
      this.set(kv[0], kv[1]);
    });
  }

  get(key) {
    const index = this.hash(key);
    return this.buckets[index].find((kv) => kv.key === key) || null;
  }

  has(key) {
    const index = this.hash(key);
    return this.buckets[index].some((kv) => kv.key === key);
  }

  remove(key) {
    const index = this.hash(key);
    const indexToDelete = this.buckets[index].findIndex((kv) => kv.key === key);
    if (indexToDelete !== -1) {
      this.buckets[index].splice(indexToDelete, 1);
      return true;
    }
    return false;
  }

  length() {
    let output = 0;

    this.buckets.forEach((bucket) => {
      if (Array.isArray(bucket))
        bucket.forEach((element) => {
          if (element !== null) {
            output++;
          }
        });
    });

    return output;
  }

  clear() {
    this.buckets = new Array(this.capacity).fill(null);
  }

  keys() {
    let output = [];

    this.buckets.forEach((bucket) => {
      if (Array.isArray(bucket))
        bucket.forEach((element) => {
          if (element !== null) {
            output.push(element.key);
          }
        });
    });

    return output;
  }

  values() {
    let output = [];

    this.buckets.forEach((bucket) => {
      if (Array.isArray(bucket))
        bucket.forEach((element) => {
          if (element !== null) {
            output.push(element.value);
          }
        });
    });

    return output;
  }

  entries() {
    let output = [];

    this.buckets.forEach((bucket) => {
      if (Array.isArray(bucket))
        bucket.forEach((element) => {
          if (element !== null) {
            output.push([element.key, element.value]);
          }
        });
    });

    return output;
  }
}

