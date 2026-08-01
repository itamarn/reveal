import {StorageService} from '../services/StorageService.js';
import {seedData} from '../data/seedData.js';
export class AppRepository{ constructor(storage=new StorageService()){this.storage=storage} async load(){const stored=await this.storage.load();if(stored)return stored;const seed=structuredClone(seedData);await this.storage.save(seed);return seed} save(state){return this.storage.save(state)} reset(){return this.storage.clear()} }
