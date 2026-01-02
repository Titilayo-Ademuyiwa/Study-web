<script>

export default{
    name:"FirstPage",
    data(){
        return{
            firstname:"",
            formFilled:false
        };
    },
    methods:{
        submit(){
            if(this.firstname.trim()!==""){
                this.formFilled=true;
            }else{
                alert("");
            }
        }
    }
};
</script>

<template>
    <div v-if="!formFilled">
       <form class="app">
          <div><input type="text" placeholder="first-name" v-model="firstname"></div>
          <div><button @click="submit">enter</button></div>
       </form>
    </div>
    <div v-else class="welcomepage">
        <div>
            Welcome, {{firstname}}
        </div>
    </div>
</template>

<style scoped>
.app{
    background:green;
}
.welcomepage{
    margin:0;
    padding:0;
    box-sizing:content-box;
    height:100vh;
    background:blue;
    overflow:hidden;
}
</style>
