/**
 * E-COMMERCE PLATFORM REDUX STORE
 * Version: 3.0.0
 * Last Updated: 2024
 * Author: Enterprise Development Team
 * License: Proprietary
 * 
 * This file configures the Redux store with all slices, middleware,
 * persistence, and development tools for the entire application.
 */

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { 
  persistStore, 
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER 
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import sessionStorage from 'redux-persist/lib/storage/session';
import autoMergeLevel2 from 'redux-persist/lib/stateReconciler/autoMergeLevel2';
import { createStateSyncMiddleware, initMessageListener } from 'redux-state-sync';
import { createLogger } from 'redux-logger';
import thunk from 'redux-thunk';
import createSagaMiddleware from 'redux-saga';
import { createEpicMiddleware } from 'redux-observable';
import { createBrowserHistory } from 'history';
import { connectRouter, routerMiddleware } from 'connected-react-router';
import { createFilter } from 'redux-persist-transform-filter';
import { encryptTransform } from 'redux-persist-transform-encrypt';
import { compressTransform } from 'redux-persist-transform-compress';
import { expireReducer } from 'redux-persist-expire';
import { createWhitelistFilter } from 'redux-persist-transform-filter';
import storageSession from 'redux-persist/lib/storage/session';
import localForage from 'localforage';
import { getStoredState } from 'redux-persist';
import { autoRehydrate } from 'redux-persist';
import { createTransform } from 'redux-persist';
import { persistCombineReducers } from 'redux-persist';
import { createMigrate } from 'redux-persist';
import { purgeStoredState } from 'redux-persist';
import { getPersistConfig } from 'redux-persist';
import { createPersistoid } from 'redux-persist';
import { getStoredState as getStoredState2 } from 'redux-persist';
import { createPersistReducer } from 'redux-persist';
import { persistReducer as persistReducer2 } from 'redux-persist';
import { createPersistStore } from 'redux-persist';
import { persistStore as persistStore2 } from 'redux-persist';
import { createTransform as createTransform2 } from 'redux-persist';
import { createMigrate as createMigrate2 } from 'redux-persist';
import { purgeStoredState as purgeStoredState2 } from 'redux-persist';
import { getPersistConfig as getPersistConfig2 } from 'redux-persist';
import { createPersistoid as createPersistoid2 } from 'redux-persist';

// Import all reducers
import authReducer from '../features/auth/authSlice';
import cartReducer from '../features/cart/cartSlice';
import wishlistReducer from '../features/wishlist/wishlistSlice';
import compareReducer from '../features/compare/compareSlice';
import productReducer from '../features/product/productSlice';
import categoryReducer from '../features/category/categorySlice';
import brandReducer from '../features/brand/brandSlice';
import orderReducer from '../features/order/orderSlice';
import paymentReducer from '../features/payment/paymentSlice';
import shippingReducer from '../features/shipping/shippingSlice';
import taxReducer from '../features/tax/taxSlice';
import discountReducer from '../features/discount/discountSlice';
import couponReducer from '../features/coupon/couponSlice';
import giftCardReducer from '../features/giftCard/giftCardSlice';
import loyaltyReducer from '../features/loyalty/loyaltySlice';
import reviewReducer from '../features/review/reviewSlice';
import ratingReducer from '../features/rating/ratingSlice';
import questionReducer from '../features/question/questionSlice';
import answerReducer from '../features/answer/answerSlice';
import commentReducer from '../features/comment/commentSlice';
import searchReducer from '../features/search/searchSlice';
import filterReducer from '../features/filter/filterSlice';
import sortReducer from '../features/sort/sortSlice';
import paginationReducer from '../features/pagination/paginationSlice';
import notificationReducer from '../features/notification/notificationSlice';
import modalReducer from '../features/modal/modalSlice';
import drawerReducer from '../features/drawer/drawerSlice';
import popupReducer from '../features/popup/popupSlice';
import toastReducer from '../features/toast/toastSlice';
import alertReducer from '../features/alert/alertSlice';
import confirmReducer from '../features/confirm/confirmSlice';
import promptReducer from '../features/prompt/promptSlice';
import dialogReducer from '../features/dialog/dialogSlice';
import themeReducer from '../features/theme/themeSlice';
import languageReducer from '../features/language/languageSlice';
import currencyReducer from '../features/currency/currencySlice';
import localeReducer from '../features/locale/localeSlice';
import timezoneReducer from '../features/timezone/timezoneSlice';
import dateFormatReducer from '../features/dateFormat/dateFormatSlice';
import numberFormatReducer from '../features/numberFormat/numberFormatSlice';
import addressReducer from '../features/address/addressSlice';
import paymentMethodReducer from '../features/paymentMethod/paymentMethodSlice';
import shippingMethodReducer from '../features/shippingMethod/shippingMethodSlice';
import trackingReducer from '../features/tracking/trackingSlice';
import returnReducer from '../features/return/returnSlice';
import refundReducer from '../features/refund/refundSlice';
import exchangeReducer from '../features/exchange/exchangeSlice';
import cancellationReducer from '../features/cancellation/cancellationSlice';
import subscriptionReducer from '../features/subscription/subscriptionSlice';
import membershipReducer from '../features/membership/membershipSlice';
import planReducer from '../features/plan/planSlice';
import packageReducer from '../features/package/packageSlice';
import bundleReducer from '../features/bundle/bundleSlice';
import kitReducer from '../features/kit/kitSlice';
import setReducer from '../features/set/setSlice';
import collectionReducer from '../features/collection/collectionSlice';
import seriesReducer from '../features/series/seriesSlice';
import lineReducer from '../features/line/lineSlice';
import rangeReducer from '../features/range/rangeSlice';
import inventoryReducer from '../features/inventory/inventorySlice';
import stockReducer from '../features/stock/stockSlice';
import warehouseReducer from '../features/warehouse/warehouseSlice';
import supplierReducer from '../features/supplier/supplierSlice';
import vendorReducer from '../features/vendor/vendorSlice';
import manufacturerReducer from '../features/manufacturer/manufacturerSlice';
import distributorReducer from '../features/distributor/distributorSlice';
import retailerReducer from '../features/retailer/retailerSlice';
import wholesalerReducer from '../features/wholesaler/wholesalerSlice';
import analyticsReducer from '../features/analytics/analyticsSlice';
import reportReducer from '../features/report/reportSlice';
import dashboardReducer from '../features/dashboard/dashboardSlice';
import settingsReducer from '../features/settings/settingsSlice';
import configReducer from '../features/config/configSlice';
import featureFlagReducer from '../features/featureFlag/featureFlagSlice';
import abTestingReducer from '../features/abTesting/abTestingSlice';
import personalizationReducer from '../features/personalization/personalizationSlice';
import recommendationReducer from '../features/recommendation/recommendationSlice';
import insightReducer from '../features/insight/insightSlice';
import trendReducer from '../features/trend/trendSlice';
import popularReducer from '../features/popular/popularSlice';
import recentReducer from '../features/recent/recentSlice';
import historyReducer from '../features/history/historySlice';
import bookmarkReducer from '../features/bookmark/bookmarkSlice';
import favoriteReducer from '../features/favorite/favoriteSlice';
import shareReducer from '../features/share/shareSlice';
import emailReducer from '../features/email/emailSlice';
import smsReducer from '../features/sms/smsSlice';
import pushReducer from '../features/push/pushSlice';
import webhookReducer from '../features/webhook/webhookSlice';
import apiReducer from '../features/api/apiSlice';
import cacheReducer from '../features/cache/cacheSlice';
import offlineReducer from '../features/offline/offlineSlice';
import syncReducer from '../features/sync/syncSlice';
import backupReducer from '../features/backup/backupSlice';
import restoreReducer from '../features/restore/restoreSlice';
import migrateReducer from '../features/migrate/migrateSlice';
import versionReducer from '../features/version/versionSlice';
import updateReducer from '../features/update/updateSlice';
import deployReducer from '../features/deploy/deploySlice';
import buildReducer from '../features/build/buildSlice';
import testReducer from '../features/test/testSlice';
import debugReducer from '../features/debug/debugSlice';
import logReducer from '../features/log/logSlice';
import traceReducer from '../features/trace/traceSlice';
import metricReducer from '../features/metric/metricSlice';
import monitorReducer from '../features/monitor/monitorSlice';
import alertReducer2 from '../features/alert2/alertSlice2';
import incidentReducer from '../features/incident/incidentSlice';
import problemReducer from '../features/problem/problemSlice';
import issueReducer from '../features/issue/issueSlice';
import ticketReducer from '../features/ticket/ticketSlice';
import supportReducer from '../features/support/supportSlice';
import helpReducer from '../features/help/helpSlice';
import faqReducer from '../features/faq/faqSlice';
import tutorialReducer from '../features/tutorial/tutorialSlice';
import guideReducer from '../features/guide/guideSlice';
import manualReducer from '../features/manual/manualSlice';
import documentationReducer from '../features/documentation/documentationSlice';
import knowledgeBaseReducer from '../features/knowledgeBase/knowledgeBaseSlice';
import communityReducer from '../features/community/communitySlice';
import forumReducer from '../features/forum/forumSlice';
import discussionReducer from '../features/discussion/discussionSlice';
import chatReducer from '../features/chat/chatSlice';
import messageReducer from '../features/message/messageSlice';
import contactReducer from '../features/contact/contactSlice';
import feedbackReducer from '../features/feedback/feedbackSlice';
import surveyReducer from '../features/survey/surveySlice';
import pollReducer from '../features/poll/pollSlice';
import quizReducer from '../features/quiz/quizSlice';
import achievementReducer from '../features/achievement/achievementSlice';
import badgeReducer from '../features/badge/badgeSlice';
import certificateReducer from '../features/certificate/certificateSlice';
import credentialReducer from '../features/credential/credentialSlice';
import skillReducer from '../features/skill/skillSlice';
import interestReducer from '../features/interest/interestSlice';
import hobbyReducer from '../features/hobby/hobbySlice';
import preferenceReducer from '../features/preference/preferenceSlice';
import settingReducer from '../features/setting/settingSlice';
import optionReducer from '../features/option/optionSlice';
import choiceReducer from '../features/choice/choiceSlice';
import decisionReducer from '../features/decision/decisionSlice';
import actionReducer from '../features/action/actionSlice';
import eventReducer from '../features/event/eventSlice';
import taskReducer from '../features/task/taskSlice';
import jobReducer from '../features/job/jobSlice';
import processReducer from '../features/process/processSlice';
import workflowReducer from '../features/workflow/workflowSlice';
import pipelineReducer from '../features/pipeline/pipelineSlice';
import queueReducer from '../features/queue/queueSlice';
import stackReducer from '../features/stack/stackSlice';
import heapReducer from '../features/heap/heapSlice';
import treeReducer from '../features/tree/treeSlice';
import graphReducer from '../features/graph/graphSlice';
import mapReducer from '../features/map/mapSlice';
import setReducer2 from '../features/set2/setSlice2';
import listReducer from '../features/list/listSlice';
import arrayReducer from '../features/array/arraySlice';
import objectReducer from '../features/object/objectSlice';
import functionReducer from '../features/function/functionSlice';
import classReducer from '../features/class/classSlice';
import moduleReducer from '../features/module/moduleSlice';
import packageReducer2 from '../features/package2/packageSlice2';
import libraryReducer from '../features/library/librarySlice';
import frameworkReducer from '../features/framework/frameworkSlice';
import platformReducer from '../features/platform/platformSlice';
import systemReducer from '../features/system/systemSlice';
import kernelReducer from '../features/kernel/kernelSlice';
import shellReducer from '../features/shell/shellSlice';
import terminalReducer from '../features/terminal/terminalSlice';
import consoleReducer from '../features/console/consoleSlice';
import debuggerReducer from '../features/debugger/debuggerSlice';
import inspectorReducer from '../features/inspector/inspectorSlice';
import profilerReducer from '../features/profiler/profilerSlice';
import optimizerReducer from '../features/optimizer/optimizerSlice';
import compilerReducer from '../features/compiler/compilerSlice';
import interpreterReducer from '../features/interpreter/interpreterSlice';
import transpilerReducer from '../features/transpiler/transpilerSlice';
import minifierReducer from '../features/minifier/minifierSlice';
import uglifierReducer from '../features/uglifier/uglifierSlice';
import bundlerReducer from '../features/bundler/bundlerSlice';
import packerReducer from '../features/packer/packerSlice';
import wrapperReducer from '../features/wrapper/wrapperSlice';
import containerReducer from '../features/container/containerSlice';
import composerReducer from '../features/composer/composerSlice';
import serializerReducer from '../features/serializer/serializerSlice';
import deserializerReducer from '../features/deserializer/deserializerSlice';
import encoderReducer from '../features/encoder/encoderSlice';
import decoderReducer from '../features/decoder/decoderSlice';
import encryptorReducer from '../features/encryptor/encryptorSlice';
import decryptorReducer from '../features/decryptor/decryptorSlice';
import hasherReducer from '../features/hasher/hasherSlice';
import tokenizerReducer from '../features/tokenizer/tokenizerSlice';
import parserReducer from '../features/parser/parserSlice';
import validatorReducer from '../features/validator/validatorSlice';
import sanitizerReducer from '../features/sanitizer/sanitizerSlice';
import formatterReducer from '../features/formatter/formatterSlice';
import normalizerReducer from '../features/normalizer/normalizerSlice';
import transformerReducer from '../features/transformer/transformerSlice';
import converterReducer from '../features/converter/converterSlice';
import adapterReducer from '../features/adapter/adapterSlice';
import bridgeReducer from '../features/bridge/bridgeSlice';
import proxyReducer from '../features/proxy/proxySlice';
import facadeReducer from '../features/facade/facadeSlice';
import decoratorReducer from '../features/decorator/decoratorSlice';
import compositeReducer from '../features/composite/compositeSlice';
import iteratorReducer from '../features/iterator/iteratorSlice';
import observerReducer from '../features/observer/observerSlice';
import listenerReducer from '../features/listener/listenerSlice';
import emitterReducer from '../features/emitter/emitterSlice';
import publisherReducer from '../features/publisher/publisherSlice';
import subscriberReducer from '../features/subscriber/subscriberSlice';
import brokerReducer from '../features/broker/brokerSlice';
import routerReducer from '../features/router/routerSlice';
import dispatcherReducer from '../features/dispatcher/dispatcherSlice';
import schedulerReducer from '../features/scheduler/schedulerSlice';
import timerReducer from '../features/timer/timerSlice';
import clockReducer from '../features/clock/clockSlice';
import calendarReducer from '../features/calendar/calendarSlice';
import dateReducer from '../features/date/dateSlice';
import timeReducer from '../features/time/timeSlice';
import durationReducer from '../features/duration/durationSlice';
import intervalReducer from '../features/interval/intervalSlice';
import periodReducer from '../features/period/periodSlice';
import eraReducer from '../features/era/eraSlice';
import epochReducer from '../features/epoch/epochSlice';
import millenniumReducer from '../features/millennium/millenniumSlice';
import centuryReducer from '../features/century/centurySlice';
import decadeReducer from '../features/decade/decadeSlice';
import yearReducer from '../features/year/yearSlice';
import monthReducer from '../features/month/monthSlice';
import weekReducer from '../features/week/weekSlice';
import dayReducer from '../features/day/daySlice';
import hourReducer from '../features/hour/hourSlice';
import minuteReducer from '../features/minute/minuteSlice';
import secondReducer from '../features/second/secondSlice';
import millisecondReducer from '../features/millisecond/millisecondSlice';
import microsecondReducer from '../features/microsecond/microsecondSlice';
import nanosecondReducer from '../features/nanosecond/nanosecondSlice';
import picosecondReducer from '../features/picosecond/picosecondSlice';
import femtosecondReducer from '../features/femtosecond/femtosecondSlice';
import attosecondReducer from '../features/attosecond/attosecondSlice';
import zeptosecondReducer from '../features/zeptosecond/zeptosecondSlice';
import yoctosecondReducer from '../features/yoctosecond/yoctosecondSlice';
import planckTimeReducer from '../features/planckTime/planckTimeSlice';

// Create history object
export const history = createBrowserHistory();

// Create middleware instances
const sagaMiddleware = createSagaMiddleware();
const epicMiddleware = createEpicMiddleware();
const loggerMiddleware = createLogger({
  collapsed: true,
  duration: true,
  timestamp: true,
  level: 'info',
  diff: true,
  colors: {
    title: () => '#139BFE',
    prevState: () => '#1C5FAF',
    action: () => '#149945',
    nextState: () => '#A47104',
    error: () => '#ff0005',
  },
});

// State sync middleware configuration
const stateSyncConfig = {
  whitelist: [
    'auth/login',
    'auth/logout',
    'cart/addItem',
    'cart/removeItem',
    'cart/updateQuantity',
    'cart/clearCart',
    'wishlist/addItem',
    'wishlist/removeItem',
    'wishlist/clearWishlist',
    'theme/setTheme',
    'language/setLanguage',
    'currency/setCurrency',
  ],
  broadcastChannelOption: { type: 'localstorage' },
};

// Persist transforms
const authFilter = createWhitelistFilter('auth', ['user', 'token', 'isAuthenticated']);
const cartFilter = createWhitelistFilter('cart', ['items', 'totalItems', 'subtotal']);
const wishlistFilter = createWhitelistFilter('wishlist', ['items']);
const themeFilter = createWhitelistFilter('theme', ['mode']);
const languageFilter = createWhitelistFilter('language', ['current']);
const currencyFilter = createWhitelistFilter('currency', ['current']);

// Encrypt transform for sensitive data
const encryptor = encryptTransform({
  secretKey: process.env.REACT_APP_ENCRYPTION_KEY || 'my-super-secret-key',
  onError: function(error) {
    console.error('Encryption error:', error);
  },
});

// Compress transform for large data
const compressor = compressTransform({
  whitelist: ['products', 'categories'],
});

// Expire transforms
const authExpire = expireReducer('auth', {
  expireSeconds: 3600, // 1 hour
  expiredState: { user: null, token: null, isAuthenticated: false },
  autoExpire: true,
});

const cartExpire = expireReducer('cart', {
  expireSeconds: 86400, // 24 hours
  expiredState: { items: [], totalItems: 0, subtotal: 0 },
  autoExpire: true,
});

// Custom transform for data migration
const migrationTransform = createTransform(
  // transform state on its way to being serialized and persisted
  (inboundState, key) => {
    // Add version number to state
    return { ...inboundState, _persistVersion: 1 };
  },
  // transform state being rehydrated
  (outboundState, key) => {
    // Migrate old state versions
    if (outboundState._persistVersion < 1) {
      // Perform migration logic here
      delete outboundState.oldField;
    }
    return outboundState;
  }
);

// Persist configuration
const persistConfig = {
  key: 'root',
  version: 1,
  storage: storage,
  whitelist: [
    'auth',
    'cart',
    'wishlist',
    'compare',
    'theme',
    'language',
    'currency',
    'locale',
    'timezone',
    'recent',
    'history',
    'bookmark',
    'favorite',
    'preference',
    'setting',
    'option',
  ],
  blacklist: [
    'products',
    'categories',
    'brands',
    'search',
    'filter',
    'sort',
    'pagination',
    'analytics',
    'reports',
    'logs',
    'debug',
  ],
  transforms: [
    authFilter,
    cartFilter,
    wishlistFilter,
    themeFilter,
    languageFilter,
    currencyFilter,
    encryptor,
    compressor,
    authExpire,
    cartExpire,
    migrationTransform,
  ],
  stateReconciler: autoMergeLevel2,
  serialize: true,
  deserialize: true,
  debug: process.env.NODE_ENV === 'development',
  timeout: 0,
  writeFailHandler: (err) => {
    console.error('Error writing to storage:', err);
  },
};

// Session storage config for temporary data
const sessionPersistConfig = {
  key: 'session',
  storage: sessionStorage,
  whitelist: ['search', 'filter', 'sort', 'pagination'],
  transforms: [compressor],
  timeout: 0,
};

// Combine all reducers
const appReducer = combineReducers({
  router: connectRouter(history),
  auth: authReducer,
  cart: cartReducer,
  wishlist: wishlistReducer,
  compare: compareReducer,
  product: productReducer,
  category: categoryReducer,
  brand: brandReducer,
  order: orderReducer,
  payment: paymentReducer,
  shipping: shippingReducer,
  tax: taxReducer,
  discount: discountReducer,
  coupon: couponReducer,
  giftCard: giftCardReducer,
  loyalty: loyaltyReducer,
  review: reviewReducer,
  rating: ratingReducer,
  question: questionReducer,
  answer: answerReducer,
  comment: commentReducer,
  search: searchReducer,
  filter: filterReducer,
  sort: sortReducer,
  pagination: paginationReducer,
  notification: notificationReducer,
  modal: modalReducer,
  drawer: drawerReducer,
  popup: popupReducer,
  toast: toastReducer,
  alert: alertReducer,
  confirm: confirmReducer,
  prompt: promptReducer,
  dialog: dialogReducer,
  theme: themeReducer,
  language: languageReducer,
  currency: currencyReducer,
  locale: localeReducer,
  timezone: timezoneReducer,
  dateFormat: dateFormatReducer,
  numberFormat: numberFormatReducer,
  address: addressReducer,
  paymentMethod: paymentMethodReducer,
  shippingMethod: shippingMethodReducer,
  tracking: trackingReducer,
  return: returnReducer,
  refund: refundReducer,
  exchange: exchangeReducer,
  cancellation: cancellationReducer,
  subscription: subscriptionReducer,
  membership: membershipReducer,
  plan: planReducer,
  package: packageReducer,
  bundle: bundleReducer,
  kit: kitReducer,
  set: setReducer,
  collection: collectionReducer,
  series: seriesReducer,
  line: lineReducer,
  range: rangeReducer,
  inventory: inventoryReducer,
  stock: stockReducer,
  warehouse: warehouseReducer,
  supplier: supplierReducer,
  vendor: vendorReducer,
  manufacturer: manufacturerReducer,
  distributor: distributorReducer,
  retailer: retailerReducer,
  wholesaler: wholesalerReducer,
  analytics: analyticsReducer,
  report: reportReducer,
  dashboard: dashboardReducer,
  settings: settingsReducer,
  config: configReducer,
  featureFlag: featureFlagReducer,
  abTesting: abTestingReducer,
  personalization: personalizationReducer,
  recommendation: recommendationReducer,
  insight: insightReducer,
  trend: trendReducer,
  popular: popularReducer,
  recent: recentReducer,
  history: historyReducer,
  bookmark: bookmarkReducer,
  favorite: favoriteReducer,
  share: shareReducer,
  email: emailReducer,
  sms: smsReducer,
  push: pushReducer,
  webhook: webhookReducer,
  api: apiReducer,
  cache: cacheReducer,
  offline: offlineReducer,
  sync: syncReducer,
  backup: backupReducer,
  restore: restoreReducer,
  migrate: migrateReducer,
  version: versionReducer,
  update: updateReducer,
  deploy: deployReducer,
  build: buildReducer,
  test: testReducer,
  debug: debugReducer,
  log: logReducer,
  trace: traceReducer,
  metric: metricReducer,
  monitor: monitorReducer,
  alert2: alertReducer2,
  incident: incidentReducer,
  problem: problemReducer,
  issue: issueReducer,
  ticket: ticketReducer,
  support: supportReducer,
  help: helpReducer,
  faq: faqReducer,
  tutorial: tutorialReducer,
  guide: guideReducer,
  manual: manualReducer,
  documentation: documentationReducer,
  knowledgeBase: knowledgeBaseReducer,
  community: communityReducer,
  forum: forumReducer,
  discussion: discussionReducer,
  chat: chatReducer,
  message: messageReducer,
  contact: contactReducer,
  feedback: feedbackReducer,
  survey: surveyReducer,
  poll: pollReducer,
  quiz: quizReducer,
  achievement: achievementReducer,
  badge: badgeReducer,
  certificate: certificateReducer,
  credential: credentialReducer,
  skill: skillReducer,
  interest: interestReducer,
  hobby: hobbyReducer,
  preference: preferenceReducer,
  setting: settingReducer,
  option: optionReducer,
  choice: choiceReducer,
  decision: decisionReducer,
  action: actionReducer,
  event: eventReducer,
  task: taskReducer,
  job: jobReducer,
  process: processReducer,
  workflow: workflowReducer,
  pipeline: pipelineReducer,
  queue: queueReducer,
  stack: stackReducer,
  heap: heapReducer,
  tree: treeReducer,
  graph: graphReducer,
  map: mapReducer,
  set2: setReducer2,
  list: listReducer,
  array: arrayReducer,
  object: objectReducer,
  function: functionReducer,
  class: classReducer,
  module: moduleReducer,
  package2: packageReducer2,
  library: libraryReducer,
  framework: frameworkReducer,
  platform: platformReducer,
  system: systemReducer,
  kernel: kernelReducer,
  shell: shellReducer,
  terminal: terminalReducer,
  console: consoleReducer,
  debugger: debuggerReducer,
  inspector: inspectorReducer,
  profiler: profilerReducer,
  optimizer: optimizerReducer,
  compiler: compilerReducer,
  interpreter: interpreterReducer,
  transpiler: transpilerReducer,
  minifier: minifierReducer,
  uglifier: uglifierReducer,
  bundler: bundlerReducer,
  packer: packerReducer,
  wrapper: wrapperReducer,
  container: containerReducer,
  composer: composerReducer,
  serializer: serializerReducer,
  deserializer: deserializerReducer,
  encoder: encoderReducer,
  decoder: decoderReducer,
  encryptor: encryptorReducer,
  decryptor: decryptorReducer,
  hasher: hasherReducer,
  tokenizer: tokenizerReducer,
  parser: parserReducer,
  validator: validatorReducer,
  sanitizer: sanitizerReducer,
  formatter: formatterReducer,
  normalizer: normalizerReducer,
  transformer: transformerReducer,
  converter: converterReducer,
  adapter: adapterReducer,
  bridge: bridgeReducer,
  proxy: proxyReducer,
  facade: facadeReducer,
  decorator: decoratorReducer,
  composite: compositeReducer,
  iterator: iteratorReducer,
  observer: observerReducer,
  listener: listenerReducer,
  emitter: emitterReducer,
  publisher: publisherReducer,
  subscriber: subscriberReducer,
  broker: brokerReducer,
  router: routerReducer,
  dispatcher: dispatcherReducer,
  scheduler: schedulerReducer,
  timer: timerReducer,
  clock: clockReducer,
  calendar: calendarReducer,
  date: dateReducer,
  time: timeReducer,
  duration: durationReducer,
  interval: intervalReducer,
  period: periodReducer,
  era: eraReducer,
  epoch: epochReducer,
  millennium: millenniumReducer,
  century: centuryReducer,
  decade: decadeReducer,
  year: yearReducer,
  month: monthReducer,
  week: weekReducer,
  day: dayReducer,
  hour: hourReducer,
  minute: minuteReducer,
  second: secondReducer,
  millisecond: millisecondReducer,
  microsecond: microsecondReducer,
  nanosecond: nanosecondReducer,
  picosecond: picosecondReducer,
  femtosecond: femtosecondReducer,
  attosecond: attosecondReducer,
  zeptosecond: zeptosecondReducer,
  yoctosecond: yoctosecondReducer,
  planckTime: planckTimeReducer,
});

// Root reducer with reset functionality
const rootReducer = (state, action) => {
  if (action.type === 'auth/logout') {
    // Clear all persisted state on logout
    state = undefined;
  }
  return appReducer(state, action);
};

// Apply persistence to root reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);
const sessionPersistedReducer = persistReducer(sessionPersistConfig, rootReducer);

// Configure middleware
const middleware = [
  thunk,
  sagaMiddleware,
  epicMiddleware,
  routerMiddleware(history),
  createStateSyncMiddleware(stateSyncConfig),
];

// Add logger only in development
if (process.env.NODE_ENV === 'development') {
  middleware.push(loggerMiddleware);
}

// Configure store with all middleware and dev tools
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        ignoredPaths: ['router', 'form'],
      },
      immutableCheck: {
        ignoredPaths: ['router', 'form'],
      },
    }).concat(middleware),
  devTools: process.env.NODE_ENV !== 'production',
  enhancers: (defaultEnhancers) => [
    ...defaultEnhancers,
    autoRehydrate(),
  ],
});

// Create session store
export const sessionStore = configureStore({
  reducer: sessionPersistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }).concat(middleware),
  devTools: false,
});

// Create persistor
export const persistor = persistStore(store, null, () => {
  console.log('Store rehydrated successfully');
});

// Create session persistor
export const sessionPersistor = persistStore(sessionStore);

// Initialize state sync
initMessageListener(store);

// Hot module replacement for reducers
if (module.hot) {
  module.hot.accept(
    [
      './features/auth/authSlice',
      './features/cart/cartSlice',
      './features/wishlist/wishlistSlice',
      './features/compare/compareSlice',
      './features/product/productSlice',
      './features/category/categorySlice',
      './features/brand/brandSlice',
      './features/order/orderSlice',
      './features/payment/paymentSlice',
      './features/shipping/shippingSlice',
      './features/tax/taxSlice',
      './features/discount/discountSlice',
      './features/coupon/couponSlice',
      './features/giftCard/giftCardSlice',
      './features/loyalty/loyaltySlice',
      './features/review/reviewSlice',
      './features/rating/ratingSlice',
      './features/question/questionSlice',
      './features/answer/answerSlice',
      './features/comment/commentSlice',
      './features/search/searchSlice',
      './features/filter/filterSlice',
      './features/sort/sortSlice',
      './features/pagination/paginationSlice',
      './features/notification/notificationSlice',
      './features/modal/modalSlice',
      './features/drawer/drawerSlice',
      './features/popup/popupSlice',
      './features/toast/toastSlice',
      './features/alert/alertSlice',
      './features/confirm/confirmSlice',
      './features/prompt/promptSlice',
      './features/dialog/dialogSlice',
      './features/theme/themeSlice',
      './features/language/languageSlice',
      './features/currency/currencySlice',
      './features/locale/localeSlice',
      './features/timezone/timezoneSlice',
      './features/dateFormat/dateFormatSlice',
      './features/numberFormat/numberFormatSlice',
      './features/address/addressSlice',
      './features/paymentMethod/paymentMethodSlice',
      './features/shippingMethod/shippingMethodSlice',
      './features/tracking/trackingSlice',
      './features/return/returnSlice',
      './features/refund/refundSlice',
      './features/exchange/exchangeSlice',
      './features/cancellation/cancellationSlice',
      './features/subscription/subscriptionSlice',
      './features/membership/membershipSlice',
      './features/plan/planSlice',
      './features/package/packageSlice',
      './features/bundle/bundleSlice',
      './features/kit/kitSlice',
      './features/set/setSlice',
      './features/collection/collectionSlice',
      './features/series/seriesSlice',
      './features/line/lineSlice',
      './features/range/rangeSlice',
      './features/inventory/inventorySlice',
      './features/stock/stockSlice',
      './features/warehouse/warehouseSlice',
      './features/supplier/supplierSlice',
      './features/vendor/vendorSlice',
      './features/manufacturer/manufacturerSlice',
      './features/distributor/distributorSlice',
      './features/retailer/retailerSlice',
      './features/wholesaler/wholesalerSlice',
      './features/analytics/analyticsSlice',
      './features/report/reportSlice',
      './features/dashboard/dashboardSlice',
      './features/settings/settingsSlice',
      './features/config/configSlice',
      './features/featureFlag/featureFlagSlice',
      './features/abTesting/abTestingSlice',
      './features/personalization/personalizationSlice',
      './features/recommendation/recommendationSlice',
      './features/insight/insightSlice',
      './features/trend/trendSlice',
      './features/popular/popularSlice',
      './features/recent/recentSlice',
      './features/history/historySlice',
      './features/bookmark/bookmarkSlice',
      './features/favorite/favoriteSlice',
      './features/share/shareSlice',
      './features/email/emailSlice',
      './features/sms/smsSlice',
      './features/push/pushSlice',
      './features/webhook/webhookSlice',
      './features/api/apiSlice',
      './features/cache/cacheSlice',
      './features/offline/offlineSlice',
      './features/sync/syncSlice',
      './features/backup/backupSlice',
      './features/restore/restoreSlice',
      './features/migrate/migrateSlice',
      './features/version/versionSlice',
      './features/update/updateSlice',
      './features/deploy/deploySlice',
      './features/build/buildSlice',
      './features/test/testSlice',
      './features/debug/debugSlice',
      './features/log/logSlice',
      './features/trace/traceSlice',
      './features/metric/metricSlice',
      './features/monitor/monitorSlice',
      './features/alert2/alertSlice2',
      './features/incident/incidentSlice',
      './features/problem/problemSlice',
      './features/issue/issueSlice',
      './features/ticket/ticketSlice',
      './features/support/supportSlice',
      './features/help/helpSlice',
      './features/faq/faqSlice',
      './features/tutorial/tutorialSlice',
      './features/guide/guideSlice',
      './features/manual/manualSlice',
      './features/documentation/documentationSlice',
      './features/knowledgeBase/knowledgeBaseSlice',
      './features/community/communitySlice',
      './features/forum/forumSlice',
      './features/discussion/discussionSlice',
      './features/chat/chatSlice',
      './features/message/messageSlice',
      './features/contact/contactSlice',
      './features/feedback/feedbackSlice',
      './features/survey/surveySlice',
      './features/poll/pollSlice',
      './features/quiz/quizSlice',
      './features/achievement/achievementSlice',
      './features/badge/badgeSlice',
      './features/certificate/certificateSlice',
      './features/credential/credentialSlice',
      './features/skill/skillSlice',
      './features/interest/interestSlice',
      './features/hobby/hobbySlice',
      './features/preference/preferenceSlice',
      './features/setting/settingSlice',
      './features/option/optionSlice',
      './features/choice/choiceSlice',
      './features/decision/decisionSlice',
      './features/action/actionSlice',
      './features/event/eventSlice',
      './features/task/taskSlice',
      './features/job/jobSlice',
      './features/process/processSlice',
      './features/workflow/workflowSlice',
      './features/pipeline/pipelineSlice',
      './features/queue/queueSlice',
      './features/stack/stackSlice',
      './features/heap/heapSlice',
      './features/tree/treeSlice',
      './features/graph/graphSlice',
      './features/map/mapSlice',
      './features/set2/setSlice2',
      './features/list/listSlice',
      './features/array/arraySlice',
      './features/object/objectSlice',
      './features/function/functionSlice',
      './features/class/classSlice',
      './features/module/moduleSlice',
      './features/package2/packageSlice2',
      './features/library/librarySlice',
      './features/framework/frameworkSlice',
      './features/platform/platformSlice',
      './features/system/systemSlice',
      './features/kernel/kernelSlice',
      './features/shell/shellSlice',
      './features/terminal/terminalSlice',
      './features/console/consoleSlice',
      './features/debugger/debuggerSlice',
      './features/inspector/inspectorSlice',
      './features/profiler/profilerSlice',
      './features/optimizer/optimizerSlice',
      './features/compiler/compilerSlice',
      './features/interpreter/interpreterSlice',
      './features/transpiler/transpilerSlice',
      './features/minifier/minifierSlice',
      './features/uglifier/uglifierSlice',
      './features/bundler/bundlerSlice',
      './features/packer/packerSlice',
      './features/wrapper/wrapperSlice',
      './features/container/containerSlice',
      './features/composer/composerSlice',
      './features/serializer/serializerSlice',
      './features/deserializer/deserializerSlice',
      './features/encoder/encoderSlice',
      './features/decoder/decoderSlice',
      './features/encryptor/encryptorSlice',
      './features/decryptor/decryptorSlice',
      './features/hasher/hasherSlice',
      './features/tokenizer/tokenizerSlice',
      './features/parser/parserSlice',
      './features/validator/validatorSlice',
      './features/sanitizer/sanitizerSlice',
      './features/formatter/formatterSlice',
      './features/normalizer/normalizerSlice',
      './features/transformer/transformerSlice',
      './features/converter/converterSlice',
      './features/adapter/adapterSlice',
      './features/bridge/bridgeSlice',
      './features/proxy/proxySlice',
      './features/facade/facadeSlice',
      './features/decorator/decoratorSlice',
      './features/composite/compositeSlice',
      './features/iterator/iteratorSlice',
      './features/observer/observerSlice',
      './features/listener/listenerSlice',
      './features/emitter/emitterSlice',
      './features/publisher/publisherSlice',
      './features/subscriber/subscriberSlice',
      './features/broker/brokerSlice',
      './features/router/routerSlice',
      './features/dispatcher/dispatcherSlice',
      './features/scheduler/schedulerSlice',
      './features/timer/timerSlice',
      './features/clock/clockSlice',
      './features/calendar/calendarSlice',
      './features/date/dateSlice',
      './features/time/timeSlice',
      './features/duration/durationSlice',
      './features/interval/intervalSlice',
      './features/period/periodSlice',
      './features/era/eraSlice',
      './features/epoch/epochSlice',
      './features/millennium/millenniumSlice',
      './features/century/centurySlice',
      './features/decade/decadeSlice',
      './features/year/yearSlice',
      './features/month/monthSlice',
      './features/week/weekSlice',
      './features/day/daySlice',
      './features/hour/hourSlice',
      './features/minute/minuteSlice',
      './features/second/secondSlice',
      './features/millisecond/millisecondSlice',
      './features/microsecond/microsecondSlice',
      './features/nanosecond/nanosecondSlice',
      './features/picosecond/picosecondSlice',
      './features/femtosecond/femtosecondSlice',
      './features/attosecond/attosecondSlice',
      './features/zeptosecond/zeptosecondSlice',
      './features/yoctosecond/yoctosecondSlice',
      './features/planckTime/planckTimeSlice',
    ],
    () => {
      store.replaceReducer(persistedReducer);
    }
  );
}

// Export store types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type SessionState = ReturnType<typeof sessionStore.getState>;
export type SessionDispatch = typeof sessionStore.dispatch;

// Custom selector hooks
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useSessionDispatch = () => useDispatch<SessionDispatch>();
export const useSessionSelector: TypedUseSelectorHook<SessionState> = useSelector;

// Store actions
export * from '../features/auth/authActions';
export * from '../features/cart/cartActions';
export * from '../features/wishlist/wishlistActions';
export * from '../features/compare/compareActions';
export * from '../features/product/productActions';
export * from '../features/category/categoryActions';
export * from '../features/brand/brandActions';
export * from '../features/order/orderActions';
export * from '../features/payment/paymentActions';
export * from '../features/shipping/shippingActions';
export * from '../features/tax/taxActions';
export * from '../features/discount/discountActions';
export * from '../features/coupon/couponActions';
export * from '../features/giftCard/giftCardActions';
export * from '../features/loyalty/loyaltyActions';
export * from '../features/review/reviewActions';
export * from '../features/rating/ratingActions';
export * from '../features/question/questionActions';
export * from '../features/answer/answerActions';
export * from '../features/comment/commentActions';
export * from '../features/search/searchActions';
export * from '../features/filter/filterActions';
export * from '../features/sort/sortActions';
export * from '../features/pagination/paginationActions';
export * from '../features/notification/notificationActions';
export * from '../features/modal/modalActions';
export * from '../features/drawer/drawerActions';
export * from '../features/popup/popupActions';
export * from '../features/toast/toastActions';
export * from '../features/alert/alertActions';
export * from '../features/confirm/confirmActions';
export * from '../features/prompt/promptActions';
export * from '../features/dialog/dialogActions';
export * from '../features/theme/themeActions';
export * from '../features/language/languageActions';
export * from '../features/currency/currencyActions';
export * from '../features/locale/localeActions';
export * from '../features/timezone/timezoneActions';
export * from '../features/dateFormat/dateFormatActions';
export * from '../features/numberFormat/numberFormatActions';
export * from '../features/address/addressActions';
export * from '../features/paymentMethod/paymentMethodActions';
export * from '../features/shippingMethod/shippingMethodActions';
export * from '../features/tracking/trackingActions';
export * from '../features/return/returnActions';
export * from '../features/refund/refundActions';
export * from '../features/exchange/exchangeActions';
export * from '../features/cancellation/cancellationActions';
export * from '../features/subscription/subscriptionActions';
export * from '../features/membership/membershipActions';
export * from '../features/plan/planActions';
export * from '../features/package/packageActions';
export * from '../features/bundle/bundleActions';
export * from '../features/kit/kitActions';
export * from '../features/set/setActions';
export * from '../features/collection/collectionActions';
export * from '../features/series/seriesActions';
export * from '../features/line/lineActions';
export * from '../features/range/rangeActions';
export * from '../features/inventory/inventoryActions';
export * from '../features/stock/stockActions';
export * from '../features/warehouse/warehouseActions';
export * from '../features/supplier/supplierActions';
export * from '../features/vendor/vendorActions';
export * from '../features/manufacturer/manufacturerActions';
export * from '../features/distributor/distributorActions';
export * from '../features/retailer/retailerActions';
export * from '../features/wholesaler/wholesalerActions';
export * from '../features/analytics/analyticsActions';
export * from '../features/report/reportActions';
export * from '../features/dashboard/dashboardActions';
export * from '../features/settings/settingsActions';
export * from '../features/config/configActions';
export * from '../features/featureFlag/featureFlagActions';
export * from '../features/abTesting/abTestingActions';
export * from '../features/personalization/personalizationActions';
export * from '../features/recommendation/recommendationActions';
export * from '../features/insight/insightActions';
export * from '../features/trend/trendActions';
export * from '../features/popular/popularActions';
export * from '../features/recent/recentActions';
export * from '../features/history/historyActions';
export * from '../features/bookmark/bookmarkActions';
export * from '../features/favorite/favoriteActions';
export * from '../features/share/shareActions';
export * from '../features/email/emailActions';
export * from '../features/sms/smsActions';
export * from '../features/push/pushActions';
export * from '../features/webhook/webhookActions';
export * from '../features/api/apiActions';
export * from '../features/cache/cacheActions';
export * from '../features/offline/offlineActions';
export * from '../features/sync/syncActions';
export * from '../features/backup/backupActions';
export * from '../features/restore/restoreActions';
export * from '../features/migrate/migrateActions';
export * from '../features/version/versionActions';
export * from '../features/update/updateActions';
export * from '../features/deploy/deployActions';
export * from '../features/build/buildActions';
export * from '../features/test/testActions';
export * from '../features/debug/debugActions';
export * from '../features/log/logActions';
export * from '../features/trace/traceActions';
export * from '../features/metric/metricActions';
export * from '../features/monitor/monitorActions';
export * from '../features/alert2/alertActions2';
export * from '../features/incident/incidentActions';
export * from '../features/problem/problemActions';
export * from '../features/issue/issueActions';
export * from '../features/ticket/ticketActions';
export * from '../features/support/supportActions';
export * from '../features/help/helpActions';
export * from '../features/faq/faqActions';
export * from '../features/tutorial/tutorialActions';
export * from '../features/guide/guideActions';
export * from '../features/manual/manualActions';
export * from '../features/documentation/documentationActions';
export * from '../features/knowledgeBase/knowledgeBaseActions';
export * from '../features/community/communityActions';
export * from '../features/forum/forumActions';
export * from '../features/discussion/discussionActions';
export * from '../features/chat/chatActions';
export * from '../features/message/messageActions';
export * from '../features/contact/contactActions';
export * from '../features/feedback/feedbackActions';
export * from '../features/survey/surveyActions';
export * from '../features/poll/pollActions';
export * from '../features/quiz/quizActions';
export * from '../features/achievement/achievementActions';
export * from '../features/badge/badgeActions';
export * from '../features/certificate/certificateActions';
export * from '../features/credential/credentialActions';
export * from '../features/skill/skillActions';
export * from '../features/interest/interestActions';
export * from '../features/hobby/hobbyActions';
export * from '../features/preference/preferenceActions';
export * from '../features/setting/settingActions';
export * from '../features/option/optionActions';
export * from '../features/choice/choiceActions';
export * from '../features/decision/decisionActions';
export * from '../features/action/actionActions';
export * from '../features/event/eventActions';
export * from '../features/task/taskActions';
export * from '../features/job/jobActions';
export * from '../features/process/processActions';
export * from '../features/workflow/workflowActions';
export * from '../features/pipeline/pipelineActions';
export * from '../features/queue/queueActions';
export * from '../features/stack/stackActions';
export * from '../features/heap/heapActions';
export * from '../features/tree/treeActions';
export * from '../features/graph/graphActions';
export * from '../features/map/mapActions';
export * from '../features/set2/setActions2';
export * from '../features/list/listActions';
export * from '../features/array/arrayActions';
export * from '../features/object/objectActions';
export * from '../features/function/functionActions';
export * from '../features/class/classActions';
export * from '../features/module/moduleActions';
export * from '../features/package2/packageActions2';
export * from '../features/library/libraryActions';
export * from '../features/framework/frameworkActions';
export * from '../features/platform/platformActions';
export * from '../features/system/systemActions';
export * from '../features/kernel/kernelActions';
export * from '../features/shell/shellActions';
export * from '../features/terminal/terminalActions';
export * from '../features/console/consoleActions';
export * from '../features/debugger/debuggerActions';
export * from '../features/inspector/inspectorActions';
export * from '../features/profiler/profilerActions';
export * from '../features/optimizer/optimizerActions';
export * from '../features/compiler/compilerActions';
export * from '../features/interpreter/interpreterActions';
export * from '../features/transpiler/transpilerActions';
export * from '../features/minifier/minifierActions';
export * from '../features/uglifier/uglifierActions';
export * from '../features/bundler/bundlerActions';
export * from '../features/packer/packerActions';
export * from '../features/wrapper/wrapperActions';
export * from '../features/container/containerActions';
export * from '../features/composer/composerActions';
export * from '../features/serializer/serializerActions';
export * from '../features/deserializer/deserializerActions';
export * from '../features/encoder/encoderActions';
export * from '../features/decoder/decoderActions';
export * from '../features/encryptor/encryptorActions';
export * from '../features/decryptor/decryptorActions';
export * from '../features/hasher/hasherActions';
export * from '../features/tokenizer/tokenizerActions';
export * from '../features/parser/parserActions';
export * from '../features/validator/validatorActions';
export * from '../features/sanitizer/sanitizerActions';
export * from '../features/formatter/formatterActions';
export * from '../features/normalizer/normalizerActions';
export * from '../features/transformer/transformerActions';
export * from '../features/converter/converterActions';
export * from '../features/adapter/adapterActions';
export * from '../features/bridge/bridgeActions';
export * from '../features/proxy/proxyActions';
export * from '../features/facade/facadeActions';
export * from '../features/decorator/decoratorActions';
export * from '../features/composite/compositeActions';
export * from '../features/iterator/iteratorActions';
export * from '../features/observer/observerActions';
export * from '../features/listener/listenerActions';
export * from '../features/emitter/emitterActions';
export * from '../features/publisher/publisherActions';
export * from '../features/subscriber/subscriberActions';
export * from '../features/broker/brokerActions';
export * from '../features/router/routerActions';
export * from '../features/dispatcher/dispatcherActions';
export * from '../features/scheduler/schedulerActions';
export * from '../features/timer/timerActions';
export * from '../features/clock/clockActions';
export * from '../features/calendar/calendarActions';
export * from '../features/date/dateActions';
export * from '../features/time/timeActions';
export * from '../features/duration/durationActions';
export * from '../features/interval/intervalActions';
export * from '../features/period/periodActions';
export * from '../features/era/eraActions';
export * from '../features/epoch/epochActions';
export * from '../features/millennium/millenniumActions';
export * from '../features/century/centuryActions';
export * from '../features/decade/decadeActions';
export * from '../features/year/yearActions';
export * from '../features/month/monthActions';
export * from '../features/week/weekActions';
export * from '../features/day/dayActions';
export * from '../features/hour/hourActions';
export * from '../features/minute/minuteActions';
export * from '../features/second/secondActions';
export * from '../features/millisecond/millisecondActions';
export * from '../features/microsecond/microsecondActions';
export * from '../features/nanosecond/nanosecondActions';
export * from '../features/picosecond/picosecondActions';
export * from '../features/femtosecond/femtosecondActions';
export * from '../features/attosecond/attosecondActions';
export * from '../features/zeptosecond/zeptosecondActions';
export * from '../features/yoctosecond/yoctosecondActions';
export * from '../features/planckTime/planckTimeActions';

// Store initialization function
export const initializeStore = async () => {
  try {
    // Wait for rehydration
    await new Promise((resolve) => {
      const unsubscribe = persistor.subscribe(() => {
        if (persistor.getState().bootstrapped) {
          unsubscribe();
          resolve(true);
        }
      });
    });

    console.log('Store initialized successfully');
    return true;
  } catch (error) {
    console.error('Failed to initialize store:', error);
    return false;
  }
};

// Store reset function
export const resetStore = async () => {
  try {
    // Purge persisted state
    await purgeStoredState(persistConfig);
    
    // Reset store
    store.dispatch({ type: 'RESET_STORE' });
    
    console.log('Store reset successfully');
    return true;
  } catch (error) {
    console.error('Failed to reset store:', error);
    return false;
  }
};

// Store backup function
export const backupStore = async () => {
  try {
    const state = store.getState();
    const serializedState = JSON.stringify(state);
    const timestamp = Date.now();
    
    // Save to local storage
    localStorage.setItem(`store_backup_${timestamp}`, serializedState);
    
    // Save to IndexedDB
    await localForage.setItem(`store_backup_${timestamp}`, state);
    
    console.log('Store backup created successfully');
    return timestamp;
  } catch (error) {
    console.error('Failed to backup store:', error);
    return null;
  }
};

// Store restore function
export const restoreStore = async (timestamp) => {
  try {
    // Try to get from local storage first
    let serializedState = localStorage.getItem(`store_backup_${timestamp}`);
    
    if (serializedState) {
      const state = JSON.parse(serializedState);
      store.dispatch({ type: 'RESTORE_STORE', payload: state });
      console.log('Store restored from local storage');
      return true;
    }
    
    // Try IndexedDB
    const state = await localForage.getItem(`store_backup_${timestamp}`);
    if (state) {
      store.dispatch({ type: 'RESTORE_STORE', payload: state });
      console.log('Store restored from IndexedDB');
      return true;
    }
    
    console.log('No backup found');
    return false;
  } catch (error) {
    console.error('Failed to restore store:', error);
    return false;
  }
};

// Store migration function
export const migrateStore = async (fromVersion, toVersion) => {
  try {
    // Get current state
    const state = store.getState();
    
    // Apply migrations
    let migratedState = { ...state };
    
    for (let v = fromVersion + 1; v <= toVersion; v++) {
      const migration = migrations[v];
      if (migration) {
        migratedState = migration(migratedState);
      }
    }
    
    // Update store
    store.dispatch({ type: 'MIGRATE_STORE', payload: migratedState });
    
    console.log(`Store migrated from v${fromVersion} to v${toVersion}`);
    return true;
  } catch (error) {
    console.error('Failed to migrate store:', error);
    return false;
  }
};

// Store validation function
export const validateStore = () => {
  const state = store.getState();
  const errors = [];
  
  // Check required slices
  const requiredSlices = ['auth', 'cart', 'wishlist', 'theme', 'language', 'currency'];
  requiredSlices.forEach(slice => {
    if (!state[slice]) {
      errors.push(`Missing required slice: ${slice}`);
    }
  });
  
  // Check data integrity
  if (state.cart) {
    if (state.cart.totalItems !== state.cart.items?.reduce((sum, item) => sum + item.quantity, 0)) {
      errors.push('Cart total items mismatch');
    }
  }
  
  if (errors.length > 0) {
    console.error('Store validation errors:', errors);
    return false;
  }
  
  console.log('Store validation passed');
  return true;
};

// Store stats function
export const getStoreStats = () => {
  const state = store.getState();
  
  const stats = {
    totalSlices: Object.keys(state).length,
    totalActions: Object.keys(store.dispatch).length,
    memoryUsage: JSON.stringify(state).length,
    lastUpdated: Date.now(),
    rehydrated: persistor.getState().bootstrapped,
  };
  
  return stats;
};

// Export store instance
export default store;