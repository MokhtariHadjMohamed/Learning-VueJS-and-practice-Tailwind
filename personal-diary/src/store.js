import { createStore } from "vuex";
import ItemsApi from "./api/itemsApi.js";

const store = createStore({
  state: {
    message: "hello from store",
    items: [],
    currentItem: {
      text: "",
      background: "#ffffff",
    },
  },
  mutations: {
    setMessage(state, newMessage) {
      state.message = newMessage;
    },
    addItem(state, newItem) {
      state.items.push(newItem);
    },
    deleteItem(state, deletedItem) {
      const index = state.items.findIndex(
        (i) =>
          i.text === deletedItem.text &&
          i.background === deletedItem.background,
      );

      if (index > -1) {
        state.items.splice(index, 1);
      }
    },
    updateCurrentItem(state, currentItem) {
      state.currentItem = currentItem;
    },
    editItem(state, { oldItem, newItem }) {
      const index = state.items.findIndex(
        (i) => i.text === oldItem.text && i.background === oldItem.background,
      );

      if (index > -1) {
        state.items[index] = newItem;
      }
    },
  },
  actions: {
    setMessage(context, newMessage) {
      const { commit } = context;
      commit("setMessage", newMessage);
    },
    loadAllItems(context) {
      const { commit } = context;
      ItemsApi.fetchAllItems().then((all) => {
        all.forEach((item) => commit("addItem", item));
      });
    },
    addItem(context, newItem) {
      const { commit } = context;
      commit("addItem", newItem);
    },
    deleteItem(context, item) {
      const { commit } = context;
      commit("deleteItem", item);
    },
    updateCurrentItem(context, currentItem) {
      const { commit } = context;
      commit("updateCurrentItem", currentItem);
    },
    editItem({ commit }, payload) {
      commit("editItem", payload);
    },
  },
  getters: {
    getCurentItem(state) {
      return state.currentItem;
    },
    getCurentItemText(state) {
      return state.currentItem.text;
    },
    getCurentItemBackground(state) {
      return state.currentItem.background;
    },
    getItems(state) {
      return state.items;
    },
  },
});

export default store;
