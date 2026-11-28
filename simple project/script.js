const sections = [
  {
    id: 1,
    title: "This is section 01",
    desc: "This is section 01 description",
  },
  {
    id: 2,
    title: "This is section 02",
    desc: "This is section 02 description",
  },
  {
    id: 3,
    title: "This is section 03",
    desc: "This is section 03 description",
  },
  {
    id: 4,
    title: "This is section 04",
    desc: "This is section 04 description",
  },
];

const app = Vue.createApp({
  data() {
    return {
      title: "My First Proejct in vue from data title creat app",
      desc: "this is my first view Project that will learn about from data title creat app",
      sections,
      link: {
        name: "Yes, take me there",
        url: "https://mokhtarihadjmohamed.com",
      },
      isDark: false,
      count: 0,
    };
  },
  methods: {
    switchMode() {
      this.isDark = !this.isDark;
    },
    incCount() {
      this.count++;
    },
    decCount() {
      this.count--;
    },
  },
});

app.component("page-header", {
  template: `
    <header class="bg-gray-600 text-white p-4 text-center">
        <div class="headerTitle text-4xl">
            {{title}}
        </div>
        <p>
            {{desc}}
        </p>
    </header>
    `,
  props: ["title", "desc"],
  //   data() {
  //     return {
  //       title: "My First Proejct in vue",
  //       desc: "this is my first view Project that will learn about",
  //     };
  //   },
});

app.mount("body");
