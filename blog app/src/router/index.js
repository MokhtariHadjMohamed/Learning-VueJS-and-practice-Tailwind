import About from "@/views/About.vue";
import Blog from "@/views/Blog.vue";
import Home from "@/views/Home.vue";
import SinglePost from "@/views/SinglePost.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/blog",
    name: "blog",
    component: Blog,
  },
  {
    path: "/about",
    name: "about",
    component: About,
  },
  {
    path: "/blog/:id",
    name: "singlePost",
    component: SinglePost,
  },
];

const router = createRouter({
  routes,
  history: createWebHistory(),
});

export default router;
