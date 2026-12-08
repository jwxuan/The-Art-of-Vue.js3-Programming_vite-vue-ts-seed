<script setup lang="ts">
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import menus from './config/menus';
import { MENUS } from './config/constant';

const router = useRouter();
const newMenus = reactive<typeof menus>([]);
const menuKeys: string[] = JSON.parse(localStorage.getItem(MENUS) as string);
menus.forEach((item) => {
  if (item.key && menuKeys.includes(item.key)) {
    newMenus.push(item);
  }
});

const exit = () => {
  router.push('/login');
  location.reload();
};
</script>

<template>
  <div id="home">
    <header>
      <button style="float: right" @click="exit">退出</button>
    </header>
    <main>
      <aside>
        <ul style="list-style: none">
          <li v-for="(item, index) in newMenus" :key="index">
            <router-link :to="item.path">{{ item.name }}</router-link>
          </li>
        </ul>
      </aside>
      <article>
        <router-view />
      </article>
    </main>
  </div>
</template>

<style lang="scss" scoped>
#home {
  height: 100vh;
  header {
    background: #f4f4f5;
    height: 70px;
  }
  main {
    display: flex;
    height: 100%;
    aside {
      width: 150px;
      background: gray;
      height: 100%;
    }
    article {
      flex: 1;
    }
  }
}
</style>
